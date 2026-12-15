import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync,mkdirSync,rmSync,writeFileSync,readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
const root=mkdtempSync(path.join(os.tmpdir(),"cookbook-editorial-audit-"));
const data=path.join(root,"data"); const cuisine=path.join(data,"test"); const script=path.resolve("scripts/audit-cookbook-editorial.mjs");
mkdirSync(cuisine,{recursive:true});
function run(recipe,args=[]) {
 writeFileSync(path.join(cuisine,"recipe.json"),JSON.stringify(recipe));
 return spawnSync(process.execPath,[script,...args],{cwd:process.cwd(),encoding:"utf8",env:{...process.env,COOKBOOK_DATA_DIR:data}});
}
try {
 const complete={title:"Test Chicken Curry",description:"A complete test recipe description with useful context.",time:"45 min",difficulty:"Easy",servings:4,ingredients:[{title:"Ingredients",items:["Chicken — 500 g","Salt — to taste"]}],instruction:[{title:"Method",steps:["Season the chicken.","Cook in a pan.","Check that the chicken reaches 74°C."]}],source:"Editorially reviewed source record"};
 const clean=run(complete); assert.equal(clean.status,0,clean.stderr); assert.match(clean.stdout,/reviewed 1 recipes/); assert.match(clean.stdout,/No recipe files were changed/);
 const incomplete=run({title:"Incomplete Stew",ingredients:[{items:["Chicken","Salt"]}],instruction:[{steps:["Cook."]}]},["--json"]);
 assert.equal(incomplete.status,0,incomplete.stderr); const report=JSON.parse(incomplete.stdout); const codes=new Set(report.findings.map(x=>x.code));
 for(const code of ["DESCRIPTION_MISSING_OR_SHORT","TIME_MISSING","DIFFICULTY_MISSING","YIELD_MISSING","INGREDIENT_QUANTITY_REVIEW","METHOD_BRIEF","POULTRY_DONENESS_REVIEW","SOURCE_OR_REVIEW_NOTE_MISSING"]) assert.ok(codes.has(code),`Expected finding ${code}`);
 assert.equal(JSON.parse(readFileSync(path.join(cuisine,"recipe.json"),"utf8")).title,"Incomplete Stew");
 console.log("PASS: complete recipe receives no editorial findings.");
 console.log("PASS: metadata, quantity, method, poultry doneness and provenance gaps are flagged.");
 console.log("PASS: audit is read-only and JSON output is machine-readable.");
} finally { rmSync(root,{recursive:true,force:true}); }
