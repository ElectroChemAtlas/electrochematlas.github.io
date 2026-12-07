import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({curriculumRecords,curriculumSubjects,curriculumLevels,topics,models,parts,page,paths,protocols,reactionCatalog,libMaterials,libMethods,wsExperiments,advExperiments,glossary,sources,prerequisites})",e);
const records=s.curriculumRecords(),ids=new Set(records.map(r=>r.id));
test("Every existing lesson has one canonical curriculum record and explicit level",()=>{
 assert.equal(records.length,s.topics.length);assert.equal(ids.size,records.length);assert.equal(records.length,78);
 for(const r of records){assert.equal(r.route,"learn/"+r.id);assert.ok(r.objective.trim());assert.ok(s.curriculumSubjects.some(g=>g[0]===r.subject));assert.ok(s.curriculumLevels.some(g=>g[0]===r.level));for(const p of r.prerequisites)assert.ok(ids.has(p),p);}
 const seen=new Set(),active=new Set();
 function visit(id){assert.ok(!active.has(id),"Prerequisite cycle at "+id);if(seen.has(id))return;active.add(id);for(const pre of s.prerequisites[id]||[])visit(pre);active.delete(id);seen.add(id);}
 for(const id of ids)visit(id);
});
test("Curriculum index preserves exactly one card per lesson and all chapter anchors in both URL modes",()=>{
 for(const url of [r=>"/"+(r?r+"/":""),r=>"#/"+r]){
  const html=s.page("learn",url);
  for(const r of records){assert.equal(html.split('data-lesson-id="'+r.id+'"').length,2);assert.ok(html.includes('href="'+url(r.route)+'"'),r.id);}
  for(let i=1;i<=14;i++)assert.ok(html.includes('id="chapter-'+i+'"'));
 }
});
test("Public route inventory and approved editorial negative regression",()=>{
 const routes=["",...s.parts.map(x=>x.toLowerCase()),"search","paths","rights","virtual-lab","research","audit","materials","characterization","knowledge-map","surface-explorer","mechanism-library","advanced-lab","comparison",...s.libMaterials.map(m=>"materials/"+m[0]),...s.libMethods.map(m=>"characterization/"+m[0]),...records.map(r=>r.route),...s.models.map(m=>"explore/"+m.id),"explore/ir-tafel"];
 assert.equal(new Set(routes).size,routes.length);
 for(const route of routes){const html=s.page(route,r=>"/"+(r?r+"/":""));for(const retired of ["pd-case","Peroxide yield above 100%","Pd appears to give two electrons","Seven controls for an apparent two-electron result"])assert.ok(!html.includes(retired),route+" "+retired);}
 for(const id of ["orr-chemistry","orr-balance","peroxide","hpor"])assert.ok(ids.has(id));
 assert.ok(s.libMaterials.some(m=>m[0]==="pd"));
 const counts={routes:routes.length,lessons:records.length,models:s.models.length,materials:s.libMaterials.length,methods:s.libMethods.length,experiments:s.wsExperiments.length,advancedExperiments:Object.keys(s.advExperiments).length,paths:s.paths.length,protocols:s.protocols.length,reactions:s.reactionCatalog.length,glossary:Object.keys(s.glossary).length,sources:s.sources.length,byLevel:Object.fromEntries(s.curriculumLevels.map(g=>[g[0],records.filter(r=>r.level===g[0]).length]))};
 console.log("Curriculum inventory: "+JSON.stringify(counts));
});
