import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";import vm from "node:vm";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(readFileSync("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({topics,models,protocols,paths,reactionCatalog,reactionDetails,topicToolsV03,targetModelSpecs,topicRefs,reactionModulesV03,sources,page})",env);
test("All four catalog targets and unique titles",()=>{
 assert.equal(s.models.length,80);assert.equal(s.reactionCatalog.length,20);assert.equal(s.protocols.length,50);assert.equal(s.paths.length,15);
 assert.equal(new Set(s.reactionCatalog.map(r=>r[0])).size,20);
 assert.equal(new Set(s.protocols.map(r=>r[0])).size,50);
 assert.equal(new Set(s.paths.map(r=>r[0])).size,15);
 assert.equal(s.topics.length,78);
});
test("Structured protocols and paths",()=>{
 const ids=new Set(s.topics.map(t=>t.id));
 for(const p of s.protocols){assert.equal(p.length,6,p[0]);assert.ok(p.every(x=>typeof x==="string"&&x.length>0),p[0]);assert.ok(ids.has(p[1]));for(const x of p.slice(2))assert.ok(x.length>20,p[0]);}
 for(const [name,objective,seq] of s.paths){const list=seq.split(" ");assert.ok(list.length>=6,name);assert.ok(list.every(id=>ids.has(id)),name);assert.equal(new Set(list).size,list.length,name);assert.ok(objective.length>20);}
});
test("All new models are crosslinked and reactions have original network and references",()=>{
 const ids=new Set(s.topics.map(t=>t.id)),linked=Object.values(s.topicToolsV03).flat(),modelIds=new Set(s.models.map(m=>m.id));
 assert.equal(linked.length,44);assert.equal(new Set(linked).size,44);
 for(const [id,list] of Object.entries(s.topicToolsV03)){assert.ok(ids.has(id),id);assert.ok(list.every(x=>modelIds.has(x)),id);}
 for(const r of s.reactionModulesV03){
  assert.ok(r.equations.length>=2,r.id);assert.ok(r.sections.length>=4,r.id);assert.ok(r.tools.length>=3,r.id);
  assert.ok(s.topicRefs[r.id].every(i=>s.sources[i]?.[1].startsWith("https://")),r.id);
  const html=s.page("learn/"+r.id,x=>"/"+x+"/");assert.ok(html.includes("Reaction and interpretation network"),r.id);assert.ok(html.includes('id="article-model-picker"'),r.id);assert.ok(html.includes("Independent scientific review pending"),r.id);
 }
});

test("Retired research-specific case and diagnostics leave no published links or case text",()=>{
 const names=["pd-case","Peroxide yield above 100%","Pd appears to give two electrons","Seven controls for an apparent two-electron result"];
 const {trouble,orrSequence,orrChecks,prerequisites,libMaterials,libMethods,troubleAnchor}=vm.runInContext("({trouble,orrSequence,orrChecks,prerequisites,libMaterials,libMethods,troubleAnchor})",env);
 assert.equal(orrSequence.length,5);assert.equal(troubleAnchor(0),"symptom-2");assert.equal(trouble[0][0],"ECSA changes between cycles");assert.equal(troubleAnchor(trouble.length-1),"symptom-"+(trouble.length+1));
 const all=["","learn","reactions","paths","analyze","reference","lab","search","materials","characterization","knowledge-map","explore","research","virtual-lab","advanced-lab","comparison","surface-explorer","mechanism-library","audit","rights",...s.topics.map(t=>"learn/"+t.id),...s.models.map(m=>"explore/"+m.id),...libMaterials.map(m=>"materials/"+m[0]),...libMethods.map(m=>"characterization/"+m[0])];
 for(const route of all){const html=s.page(route,r=>"/"+r+"/");for(const name of names)assert.ok(!html.includes(name),route+": "+name);}
 assert.ok(!Object.hasOwn(orrChecks,"pd-case"));assert.ok(!Object.hasOwn(prerequisites,"pd-case"));
 const orr=s.page("learn/orr-chemistry",r=>"/"+r+"/");assert.ok(orr.includes("OF 5"));assert.ok(s.page("analyze",r=>"/"+r+"/").includes('id="symptom-2"'));assert.ok(!s.page("analyze",r=>"/"+r+"/").includes('id="symptom-0"'));
});
