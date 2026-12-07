import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";import vm from "node:vm";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","home","library","advanced","render"])vm.runInContext(readFileSync("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({topics,models,protocols,paths,reactionCatalog,reactionDetails,topicToolsV03,targetModelSpecs,topicRefs,reactionModulesV03,sources,page})",env);
test("All four catalog targets and unique titles",()=>{
 assert.equal(s.models.length,80);assert.equal(s.reactionCatalog.length,20);assert.equal(s.protocols.length,50);assert.equal(s.paths.length,15);
 assert.equal(new Set(s.reactionCatalog.map(r=>r[0])).size,20);
 assert.equal(new Set(s.protocols.map(r=>r[0])).size,50);
 assert.equal(new Set(s.paths.map(r=>r[0])).size,15);
 assert.equal(s.topics.length,79);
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
