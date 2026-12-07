import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({foundationLessons,foundationReferenceAssignments,foundationScenarioParameters,foundationModuleRenderers,foundationSectionLabels,topics,models,page,kgRegistry,assignedTopicRefs,sources})",e);
const ids=Object.keys(s.foundationLessons),g=s.kgRegistry();
test("Ten deep lessons satisfy the reusable scientific lesson/module contract",()=>{
 assert.equal(ids.length,10);
 for(const id of ids){
  const r=s.foundationLessons[id],topic=s.topics.find(t=>t.id===id);
  assert.ok(topic,id);assert.equal(r.module.model,topic.tool,id);assert.ok(Object.hasOwn(s.foundationModuleRenderers,r.module.kind),id);
  for(const [key,min] of [["objectives",3],["intuition",2],["derivation",4],["domain",2],["experiment",2],["interpretation",2],["misconceptions",2],["assessment",2],["links",2]])assert.ok(r[key].length>=min,id+" "+key);
  for(const item of r.links)assert.ok(g.nodes.has(item[0]),id+" "+item[0]);
  assert.equal(new Set(r.module.scenarios.map(x=>x.id)).size,2,id);
  assert.ok(r.module.question.length>30,id);
  const totalWords=[...r.intuition,...r.derivation.flat(),...r.domain,...r.experiment,...r.interpretation.flat(),...r.misconceptions.flat(),...r.assessment.flat()].join(" ").split(/\s+/).length;assert.ok(totalWords>=350,id+" word depth "+totalWords);
 }
});
test("All twenty guided scenarios independently benchmark existing numerical model values and units",()=>{
 for(const id of ids){
  const {module}=s.foundationLessons[id],m=s.models.find(x=>x.id===module.model);
  for(const scenario of module.scenarios){
   const params=s.foundationScenarioParameters(module,scenario),r=m.calc(params);
   assert.ok(Number.isFinite(r.value),id+" "+scenario.id);
   assert.equal(r.unit,scenario.unit,id+" "+scenario.id+" units");
   assert.ok(Math.abs(r.value-scenario.expected)<=scenario.tolerance,id+" "+scenario.id+": "+r.value+" vs "+scenario.expected);
   assert.ok(r.points.every(row=>row.every(Number.isFinite)),id);
  }
  assert.throws(()=>s.foundationScenarioParameters(module,{params:{notAField:1}}));
 }
});
test("Canonical lesson anchors, original model and original checks survive both hosting modes",()=>{
 for(const url of [r=>"/"+(r?r+"/":""),r=>"#/"+r]){
  for(const id of ids){
   const h=s.page("learn/"+id,url),t=s.topics.find(x=>x.id===id);
   for(const anchor of [...s.foundationSectionLabels.map(x=>x[0]),"principle","equations","interactive","experiment","limits","knowledge","references"])assert.equal(h.split('id="'+anchor+'"').length,2,id+" "+anchor);
   assert.ok(h.includes('data-article-model="'+t.tool+'"'),id);assert.ok(h.includes(t.question),id);
   assert.equal(h.split('data-foundation-load=').length,3,id);
   assert.ok(h.includes("Independent scientific review pending"),id);
  }
 }
 for(const t of s.topics.filter(x=>!ids.includes(x.id)))assert.ok(!s.page("learn/"+t.id,r=>"/"+r+"/").includes("data-foundation-lesson="),t.id);
});
test("Source assignments preserve canonical source index and connect the new citations to graph",()=>{
 for(const [,href,,lessons] of s.foundationReferenceAssignments){
  const i=s.sources.findIndex(x=>x[1]===href);assert.ok(i>=0,href);
  for(const id of lessons){const t=s.topics.find(x=>x.id===id);assert.ok(s.assignedTopicRefs(t).includes(i),id);assert.ok(g.edges.some(e=>e.from===id&&e.to==="source:source-"+i&&e.kind==="citation"),id);}
 }
});
