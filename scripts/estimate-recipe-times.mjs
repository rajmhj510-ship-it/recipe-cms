import fs from "node:fs";
// Generated durations remain estimates; refresh removes unsupported inferred fields.
import path from "node:path";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";
const root=path.resolve(process.env.COOKBOOK_DATA_DIR??"content/cookbook/data");
const write=process.argv.includes("--write");
const refreshEstimates=process.argv.includes("--refresh-estimates");
const durationPattern=/((?:\d+(?:\.\d+)?(?:[¼½¾])?|[¼½¾]))(?:\s*[-–]\s*((?:\d+(?:\.\d+)?(?:[¼½¾])?|[¼½¾])))?\s*(hours?|hrs?|hr|h|minutes?|mins?|min|m)\b/gi;
const heatPattern=/\b(bake|roast|fry|frying|deep[- ]?fry|simmer|boil|grill|broil|steam|poach|sear|saute|sauté|toast|cook|cooking|heat|flip|finish|pressure cook|air[- ]?fry|microwave)\b/gi;
const prepPattern=/\b(prepare|mix|knead|chop|dice|slice|grate|peel|whisk|blend|combine|toss|assemble|shape|fold|beat|grind|mince|crush)\b/gi;
const passivePattern=/\b(soak\w*|marinat(?:e|ing|es)|marinated(?=\s+for)|refrigerat\w*|take(?:\s+\w+){0,4}\s+out\s+of\s+(?:the\s+)?fridge|chill\w*|cool\w*|rest\w*|rise\w*|proof\w*|ferment\w*|dehydrat\w*|drying|drain\w*|stand\w*|sit\w*|set\w*|absorb\w*|freez\w*|hang\w*|leave(?:\s+\w+){0,3}\s+uncovered|room\s+temperature|overnight)\b/gi;
function collectJson(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{const full=path.join(dir,entry.name);if(entry.isDirectory())return collectJson(full);return entry.isFile()&&entry.name.endsWith(".json")?[full]:[];});}
function cuePositions(text,pattern){return Array.from(text.matchAll(new RegExp(pattern.source,pattern.flags)),match=>({start:match.index,end:match.index+match[0].length}));}
function distanceToCue(index,cue){if(index<cue.start)return cue.start-index;if(index>cue.end)return index-cue.end;return 0;}
function classifyDuration(text,index,sectionTitleOffset=0){
 const cues=[...cuePositions(text,heatPattern).map(cue=>({...cue,kind:"cook"})),...cuePositions(text,prepPattern).map(cue=>({...cue,kind:"prep"})),...cuePositions(text,passivePattern).map(cue=>({...cue,kind:"passive"}))].filter(cue=>cue.kind==="passive"||cue.start>=sectionTitleOffset||(cue.kind==="cook"&&!["cook","cooking"].includes(text.slice(cue.start,cue.end).toLowerCase())));
 const relevantCues=cues.filter(cue=>cue.start<=index||!/[.!?](?:["')\]]*)\s+[A-Z]/.test(text.slice(index,cue.start)));
 const hasPassiveAfter=relevantCues.some(cue=>cue.kind==="passive"&&cue.start>=index);
 const hasActiveBefore=relevantCues.some(cue=>cue.kind!=="passive"&&cue.start<index);
 if(hasPassiveAfter&&!hasActiveBefore)return "passive";
 const nearestPassive=relevantCues.filter(cue=>cue.kind==="passive").sort((a,b)=>distanceToCue(index,a)-distanceToCue(index,b))[0];
 const nearestActive=relevantCues.filter(cue=>cue.kind!=="passive").sort((a,b)=>distanceToCue(index,a)-distanceToCue(index,b))[0];
 if(nearestPassive&&nearestActive&&nearestPassive.start<index&&nearestActive.start>index)return "passive";
 relevantCues.sort((a,b)=>distanceToCue(index,a)-distanceToCue(index,b));
 return relevantCues[0]?.kind??null;
}
function parseDurationAmount(value){
 const fraction=value.match(/([¼½¾])$/);
 if(!fraction)return Number(value);
 const whole=value.slice(0,-1);
 const fractionValue={"¼":0.25,"½":0.5,"¾":0.75}[fraction[1]];
 return Number(whole||0)+fractionValue;
}
function timedSteps(text,sectionTitle="",previousStep=""){
 const sectionPrefix=sectionTitle?sectionTitle+" ":"";
 const previousPrefix=previousStep?previousStep+" ":"";
 const context=sectionPrefix+previousPrefix+text;
 const activeCueOffset=sectionPrefix.length;
 const durationOffset=sectionPrefix.length+previousPrefix.length;
 const entries=[];
 for(const match of text.matchAll(durationPattern)){
  const firstAmount=parseDurationAmount(match[1]);
  const amount=match[2]?(firstAmount+parseDurationAmount(match[2]))/2:firstAmount;
  const unit=match[3].toLowerCase();
  const baseMinutes=/^(hours?|hrs?|hr|h)$/.test(unit)?Math.round(amount*60):Math.round(amount);
  const suffix=text.slice(match.index+match[0].length);
  const minutes=/^\s*(?:(?:per|each)\s+side|on\s+each\s+side)\b/i.test(suffix)?baseMinutes*2:baseMinutes;
  if(!Number.isFinite(minutes)||minutes<1||minutes>1440)continue;
  entries.push({minutes,kind:classifyDuration(context,match.index+durationOffset,activeCueOffset)});
 }
 return entries;
}
function estimate(recipe){
 const prepDurations=[];
 const sequentialCookDurations=[];
 const alternativeSectionDurations=[];
 const pressurePotAlternativeDurations=[];
 const sections=Array.isArray(recipe.instruction)?recipe.instruction:[];
 const optionPattern=/\boption\s+[a-z0-9]+\b|\balternative\s+(?:method|option)\b/i;
 const optionSections=sections.filter(section=>optionPattern.test(String(section?.title??"")));
 const hasAlternativeSections=optionSections.length>1;
 for(const section of sections){
  const sectionSteps=Array.isArray(section?.steps)?section.steps.map(String):[];
  const isAlternativeSection=hasAlternativeSections&&optionPattern.test(String(section?.title??""));
  const hasPressurePotAlternatives=sectionSteps.some(step=>/pressure cooker/i.test(step))&&sectionSteps.some(step=>/regular pot/i.test(step));
  const alternativeCookDurations=[];
  let alternativeSectionDuration=0;
  // Adjacent, explicitly labeled method steps (for example, "Stovetop:" and
  // "Oven:") are alternatives, not sequential cooking stages. Only group
  // contiguous runs with at least two distinct recognized method labels.
  const methodLabelPattern=/^\s*(?:\d+[.)]\s*)?(stovetop|oven|bake|skillet|frying\s+pan|pressure\s+cooker|regular\s+pot|slow\s+cooker|air\s+fryer|deep\s+fryer|grill|broiler)\s*:/i;
  const labeledRuns=[];
  let currentRun=[];
  for(let stepIndex=0;stepIndex<sectionSteps.length;stepIndex++){
   const match=sectionSteps[stepIndex].match(methodLabelPattern);
   if(match){
    currentRun.push({stepIndex,label:match[1].toLowerCase().replace(/\s+/g," ")});
   }else{
    if(currentRun.length>1&&new Set(currentRun.map(item=>item.label)).size>1)labeledRuns.push(currentRun);
    currentRun=[];
   }
  }
  if(currentRun.length>1&&new Set(currentRun.map(item=>item.label)).size>1)labeledRuns.push(currentRun);
  const labeledAlternativeByStep=new Map();
  labeledRuns.forEach((run,runIndex)=>run.forEach(item=>labeledAlternativeByStep.set(item.stepIndex,runIndex)));
  const labeledAlternativeDurations=new Map();
  for(let stepIndex=0;stepIndex<sectionSteps.length;stepIndex++){
   const step=sectionSteps[stepIndex];
   const previousStep=/\btakes\b/i.test(step)?sectionSteps[stepIndex-1]??"": "";
   const timed=timedSteps(step,String(section?.title??""),previousStep);
   for(const kind of ["cook","prep"]){
    const values=timed.filter(entry=>entry.kind===kind).map(entry=>entry.minutes);
    if(!values.length)continue;
    const alternatives=/\b(or|either|alternatively|option)\b/i.test(step);
    const duration=alternatives?Math.max(...values):values.reduce((sum,value)=>sum+value,0);
    if(kind==="cook"&&isAlternativeSection){
     alternativeSectionDuration+=duration;
    }else if(kind==="cook"&&labeledAlternativeByStep.has(stepIndex)){
     const group=labeledAlternativeByStep.get(stepIndex);
     if(!labeledAlternativeDurations.has(group))labeledAlternativeDurations.set(group,[]);
     labeledAlternativeDurations.get(group).push(duration);
    }else if(kind==="cook"&&hasPressurePotAlternatives&&/pressure cooker|regular pot/i.test(step)){
     alternativeCookDurations.push(duration);
    }else if(kind==="cook"){
     sequentialCookDurations.push(duration);
    }else{
     prepDurations.push(duration);
    }
   }
  }
  if(alternativeSectionDuration>0) alternativeSectionDurations.push(alternativeSectionDuration);
  if(alternativeCookDurations.length) pressurePotAlternativeDurations.push(Math.max(...alternativeCookDurations));
  for(const durations of labeledAlternativeDurations.values())sequentialCookDurations.push(Math.max(...durations));
 }
 const sectionAlternativeTotal=alternativeSectionDurations.length?Math.max(...alternativeSectionDurations):0;
 const pressurePotAlternativeTotal=pressurePotAlternativeDurations.reduce((sum,value)=>sum+value,0);
 const cookTime=sequentialCookDurations.reduce((sum,value)=>sum+value,0)+sectionAlternativeTotal+pressurePotAlternativeTotal;
 return{
  prepTime:prepDurations.length?prepDurations.reduce((sum,value)=>sum+value,0):null,
  cookTime:sequentialCookDurations.length||sectionAlternativeTotal||pressurePotAlternativeTotal?cookTime:null
 };
}
if(!fs.existsSync(root))throw new Error("Cookbook data directory not found: "+root);
let scanned=0,updated=0,refreshed=0,unsupportedRemoved=0,skipped=0,withoutReliableTiming=0;
const changes=[];
for(const file of collectJson(root)){
 let recipe;
 try{const source=fs.readFileSync(file,"utf8");const duplicates=findDuplicateJsonKeys(source);if(duplicates.length)throw new Error(file+": duplicate JSON object key(s): "+duplicates.map(({key,line})=>`"${key}" at line ${line}`).join(", "));recipe=JSON.parse(source);}catch(error){throw new Error("Invalid or ambiguous recipe JSON in "+file+": "+error.message,{cause:error});}
 if(!recipe||Array.isArray(recipe)||typeof recipe!=="object"||typeof recipe.title!=="string"||!recipe.title.trim()||!Array.isArray(recipe.instruction)){skipped++;continue;}
 scanned++;
 const values=estimate(recipe);
 const isEstimated=recipe.timeIsEstimated===true;
 const before={prepTime:recipe.prepTime??null,cookTime:recipe.cookTime??null,timeIsEstimated:isEstimated};
 const removedFields=[];
 const hasEditorTiming=!isEstimated&&([recipe.prepTime,recipe.cookTime].some(value=>Number.isInteger(value)&&value>=0));
 if(hasEditorTiming)continue;
 if(values.prepTime===null&&values.cookTime===null)withoutReliableTiming++;
 const missingPrep=!Number.isInteger(recipe.prepTime)||recipe.prepTime<0;
 const missingCook=!Number.isInteger(recipe.cookTime)||recipe.cookTime<0;
 let changed=false;
 if(isEstimated&&refreshEstimates){
  for(const [field,value] of [["prepTime",values.prepTime],["cookTime",values.cookTime]]){
   if(value===null){
    if(Object.hasOwn(recipe,field)){delete recipe[field];changed=true;unsupportedRemoved++;removedFields.push(field);}
   }else if(recipe[field]!==value){recipe[field]=value;changed=true;}
  }
  if(values.prepTime===null&&values.cookTime===null){
   if(Object.hasOwn(recipe,"timeIsEstimated")){delete recipe.timeIsEstimated;changed=true;}
  }
  if(changed)refreshed++;
 }else if(!isEstimated){
  if(missingPrep&&values.prepTime!==null){recipe.prepTime=values.prepTime;changed=true;}
  if(missingCook&&values.cookTime!==null){recipe.cookTime=values.cookTime;changed=true;}
  if(changed)recipe.timeIsEstimated=true;
 }
 if(!changed)continue;
 updated++;
 changes.push({
  file:path.relative(root,file).split(path.sep).join("/"),
  id:recipe.id??null,
  title:recipe.title,
  before,
  after:{prepTime:recipe.prepTime??null,cookTime:recipe.cookTime??null,timeIsEstimated:recipe.timeIsEstimated===true},
  removedFields
 });
 if(write)fs.writeFileSync(file,JSON.stringify(recipe,null,2)+"\n");
}
console.log("Recipe time estimate scan complete.");
console.log("Recipes scanned: "+scanned);
console.log("Recipes updated: "+updated+(write?"":" (dry run; pass --write to save)"));
console.log("Previously estimated recipes refreshed: "+refreshed);
console.log("Unsupported generated fields removed: "+unsupportedRemoved);
console.log("Recipes without reliable timing cues: "+withoutReliableTiming);
console.log("Files skipped: "+skipped);
if(refreshEstimates&&changes.length){
 console.log("ESTIMATE_CHANGE_JSON_BEGIN");
 for(const change of changes)console.log("ESTIMATE_CHANGE "+JSON.stringify(change));
 console.log("ESTIMATE_CHANGE_JSON_END");
}
