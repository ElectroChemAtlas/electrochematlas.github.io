import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({URLSearchParams});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({kgRegistry,kgTypes,kgRelations,kgURL,kgMatch,kgConnections,kgOptions,kgFocusURL,kgSearchExtras,page,topics,models,protocols,paths,glossary,sources,libMaterials,libMethods,wsExperiments,advExperiments,wsModes,reactionCatalog,trouble,libDiagnostics,studyExerciseMeta,experimentalCases})",e);
const g=s.kgRegistry(),count=type=>[...g.nodes.values()].filter(n=>n.type===type).length;
test("Knowledge registry covers all existing core catalog entries without duplicate entity IDs",()=>{
 const expected={lesson:s.topics.length,equation:s.models.length,model:s.models.length+1,reaction:s.reactionCatalog.length,material:s.libMaterials.length,method:s.libMethods.length,experiment:s.wsExperiments.length,advanced:Object.keys(s.advExperiments).length,analysis:Object.keys(s.wsModes).length,protocol:s.protocols.length,diagnostic:s.trouble.length+s.libDiagnostics.length,course:s.paths.length,definition:Object.keys(s.glossary).length,exercise:Object.keys(s.studyExerciseMeta).length};
 for(const [t,n] of Object.entries(expected))assert.equal(count(t),n,t);
 assert.ok(g.sourceEntries.length>0);assert.equal(new Set(g.sourceEntries.map(x=>x.id)).size,g.sourceEntries.length);assert.equal(g.sourceEntries.filter(x=>x.href.includes('T06343')).length,1);assert.equal(new Set(g.sourceEntries.map(s=>s.anchor)).size,g.sourceEntries.length);
 assert.equal(g.nodes.size,[...g.nodes.values()].filter(n=>Object.hasOwn(s.kgTypes,n.type)).length);
 for(const t of s.topics)assert.ok(g.adjacency.get(t.id).length>0,t.id);
 console.log("Knowledge inventory: "+JSON.stringify({entities:g.nodes.size,relationships:g.edges.length,byType:Object.fromEntries(Object.keys(s.kgTypes).map(t=>[t,count(t)]))}));
});
test("Typed directed relationships are valid and reciprocal navigation is explicit",()=>{
 const keys=new Set();
 for(const edge of g.edges){assert.ok(g.nodes.has(edge.from)&&g.nodes.has(edge.to));assert.notEqual(edge.from,edge.to);assert.ok(Object.hasOwn(s.kgRelations,edge.kind));assert.ok(edge.evidence);const key=[edge.from,edge.kind,edge.to].join("|");assert.ok(!keys.has(key));keys.add(key);
 assert.ok(g.adjacency.get(edge.from).some(x=>x.id===edge.to&&x.kind===edge.kind&&x.direction==="out"));assert.ok(g.adjacency.get(edge.to).some(x=>x.id===edge.from&&x.kind===edge.kind&&x.direction==="in"));}
 assert.equal([...g.adjacency.values()].reduce((a,x)=>a+x.length,0),2*g.edges.length);
 const active=new Set(),seen=new Set();function visit(id){assert.ok(!active.has(id),"Prerequisite cycle: "+id);if(seen.has(id))return;active.add(id);for(const x of g.adjacency.get(id).filter(e=>e.kind==="prerequisite"&&e.direction==="out"))visit(x.id);active.delete(id);seen.add(id);}for(const t of s.topics)visit(t.id);
 assert.ok(s.kgConnections("ohmic","model").some(e=>e.id==="model:ir-tafel"));
});
test("All knowledge entity routes and fragment targets exist, hosted and standalone",()=>{
 const renderCache=new Map(),url=r=>"/"+(r?r+"/":"");
 for(const n of g.nodes.values()){
  if(!renderCache.has(n.route))renderCache.set(n.route,s.page(n.route,url));const html=renderCache.get(n.route);
  assert.ok(html.includes("<h1>"),n.id);
  if(n.anchor)assert.ok(html.includes('id="'+n.anchor+'"'),n.id+" anchor "+n.anchor);
  const href=s.kgURL(n,url),single=s.kgURL(n,r=>"#/"+r);
  assert.ok(href.startsWith(url(n.route)),n.id);assert.ok(single.startsWith("#/"+n.route),n.id);
  if(n.params)for(const [k,v] of Object.entries(n.params)){assert.ok(href.includes(k+"="+encodeURIComponent(v)));assert.ok(single.includes(k+"="+encodeURIComponent(v)));}
  if(n.anchor)assert.ok(single.includes("open="+encodeURIComponent(n.anchor)));
 }
 assert.ok(s.kgOptions("Nernst","interface").includes('value="equation:nernst"'));
 assert.ok(s.kgMatch(g.nodes.get("reaction:co2rr"),"CO2RR"));
 assert.ok(s.kgFocusURL("equation:nernst",url).includes("focus=equation%3Anernst"));
 assert.ok(s.kgSearchExtras().some(r=>r[5]==="equation-nernst"));
});

 test("Every explicitly assigned experimental-case citation is navigable from the case and preserves its URL",()=>{
 for(const c of Object.values(s.experimentalCases))for(const [,href] of c.literature||[]){
  const refs=g.sourceEntries.filter(r=>r.urls.includes(href));assert.ok(refs.length,c.id+" "+href);
  assert.ok(refs.some(r=>g.edges.some(e=>e.from==="case:"+c.id&&e.to===r.id&&e.kind==="citation")),c.id);
 }
});
