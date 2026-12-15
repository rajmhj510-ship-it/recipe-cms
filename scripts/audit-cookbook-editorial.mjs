import fs from "node:fs";
import path from "node:path";
const dataRoot = path.resolve(process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data");
const jsonOutput = process.argv.includes("--json");
const outputIndex = process.argv.indexOf("--output");
const outputPath = outputIndex >= 0 ? process.argv[outputIndex + 1] : null;
const findings = [];
const recipes = [];
const titleOwners = new Map();
function walk(directory) {
  if (!fs.existsSync(directory)) throw new Error(`Cookbook data directory not found: ${directory}`);
  return fs.readdirSync(directory, { withFileTypes: true }).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(entry => {
    const fullPath=path.join(directory,entry.name);
    if(entry.isDirectory()) return walk(fullPath);
    return entry.isFile()&&entry.name.endsWith(".json")?[fullPath]:[];
  });
}
function add(recipe,file,code,level,message,details) {
  findings.push({file:path.relative(process.cwd(),file).split(path.sep).join("/"),recipe:recipe.title,code,level,message,...(details?{details}:{})});
}
function items(sections,field) {
  return Array.isArray(sections)?sections.flatMap(section=>Array.isArray(section?.[field])?section[field].filter(item=>typeof item==="string"):[]):[];
}
function hasQuantityOrQualifier(item) {
  return /(?:\d|½|⅓|⅔|¼|¾|⅛|⅜|⅝|⅞)\s*(?:g\b|kg\b|mg\b|ml\b|l\b|tsp\b|tbsp\b|cup\b|cups\b|oz\b|lb\b|inch(?:es)?\b|clove(?:s)?\b|piece(?:s)?\b|large\b|medium\b|small\b|to taste|as needed|for serving|for garnish|enough to|optional)/i.test(item);
}
function auditRecipe(recipe,file) {
  recipes.push({title:recipe.title,file});
  const key=recipe.title.trim().toLocaleLowerCase();
  if(titleOwners.has(key)) add(recipe,file,"POSSIBLE_DUPLICATE_TITLE","review","Another recipe has the same normalized title; compare identity and variants before merging.",`Also found in ${path.relative(process.cwd(),titleOwners.get(key)).split(path.sep).join("/")}`);
  else titleOwners.set(key,file);
  if(typeof recipe.description!=="string"||recipe.description.trim().length<40) add(recipe,file,"DESCRIPTION_MISSING_OR_SHORT","review","Add or improve the recipe description; avoid unsupported authenticity or health claims.");
  if(typeof recipe.time!=="string"||!recipe.time.trim()) add(recipe,file,"TIME_MISSING","review","Estimate preparation, cooking and passive time separately before publishing.");
  if(typeof recipe.difficulty!=="string"||!recipe.difficulty.trim()) add(recipe,file,"DIFFICULTY_MISSING","review","Assign a consistent difficulty level using the project's editorial scale.");
  if(!recipe.servings&&!recipe.yield&&!recipe.servingSize) add(recipe,file,"YIELD_MISSING","review","Specify a realistic yield or serving count so quantities can be interpreted.");
  const ingredients=items(recipe.ingredients,"items");
  const steps=items(recipe.instruction,"steps");
  if(!ingredients.length) add(recipe,file,"INGREDIENTS_EMPTY","blocker","No ingredient items were found.");
  else {
    const unclear=ingredients.filter(item=>!hasQuantityOrQualifier(item));
    if(unclear.length) add(recipe,file,"INGREDIENT_QUANTITY_REVIEW","review","Some ingredient lines may need measurable quantities or an explicit qualifier.",unclear);
  }
  if(!steps.length) add(recipe,file,"METHOD_EMPTY","blocker","No method steps were found.");
  else if(steps.length<3) add(recipe,file,"METHOD_BRIEF","review","The method is unusually brief; confirm preparation, cooking and doneness cues are sufficient.",`${steps.length} step(s)`);
  const ingredientText=ingredients.join(" ").toLowerCase();
  const methodText=steps.join(" ").toLowerCase();
  if(/\b(chicken|poultry|turkey)\b/.test(ingredientText)&&!/\b(thermometer|74\s*°?c|165\s*°?f|fully cooked|no longer pink)\b/i.test(methodText)) add(recipe,file,"POULTRY_DONENESS_REVIEW","review","Poultry appears in the ingredients; add a reliable doneness check and safe handling guidance.");
  if(/\b(beef|buff|pork|lamb|mutton|mince|ground meat)\b/.test(ingredientText)&&!/\b(thermometer|internal temperature|fully cooked|well done)\b/i.test(methodText)) add(recipe,file,"MEAT_DONENESS_REVIEW","review","Meat appears in the ingredients; verify appropriate doneness guidance for the cut and preparation.");
  if(!recipe.source&&!recipe.sources&&!recipe.editorialNotes) add(recipe,file,"SOURCE_OR_REVIEW_NOTE_MISSING","review","No source or editorial review note is recorded; add provenance when adapted or authenticity claims need support.");
}
for(const file of walk(dataRoot)) {
  let value;
  try { value=JSON.parse(fs.readFileSync(file,"utf8")); }
  catch(error) { findings.push({file:path.relative(process.cwd(),file).split(path.sep).join("/"),code:"INVALID_JSON",level:"blocker",message:`JSON could not be parsed: ${error.message}`}); continue; }
  if(Array.isArray(value)) continue;
  if(!value||typeof value!=="object"||typeof value.title!=="string"||!value.title.trim()) continue;
  auditRecipe(value,file);
}
const counts={recipes:recipes.length,findings:findings.length,blockers:findings.filter(x=>x.level==="blocker").length,reviewItems:findings.filter(x=>x.level==="review").length,recipesWithFindings:new Set(findings.map(x=>x.file)).size};
const report={generatedAt:new Date().toISOString(),dataRoot:path.relative(process.cwd(),dataRoot),counts,findings};
if(outputPath) fs.writeFileSync(outputPath,JSON.stringify(report,null,2)+"\n");
if(jsonOutput) console.log(JSON.stringify(report,null,2));
else {
 console.log(`Editorial preflight reviewed ${counts.recipes} recipes: ${counts.findings} finding(s) across ${counts.recipesWithFindings} recipe(s).`);
 console.log(`Blockers: ${counts.blockers}; editorial review suggestions: ${counts.reviewItems}.`);
 for(const f of findings) { console.log(`[${f.level.toUpperCase()}] ${f.file} — ${f.code}: ${f.message}`); if(f.details) console.log(`  Details: ${Array.isArray(f.details)?f.details.join("; "):f.details}`); }
 console.log("Heuristic findings are prompts for editorial review, not proof that a recipe is wrong. No recipe files were changed.");
}
