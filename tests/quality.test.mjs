import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({models,topics,page,mathSpecs,typeset,symbolTable,protocols,paths,reactionCatalog})",e);
test("Every model equation, symbol table and default result is present and finite",()=>{
 for(const m of s.models){assert.ok(s.mathSpecs[m.id],m.id);assert.ok(s.typeset(m).includes("<math"),m.id);assert.ok(s.symbolTable(m.id).includes("<table>"),m.id);const params=Object.fromEntries(m.fields.map(([k,,v])=>[k,Array.isArray(v)?v[0]:v]));const v=m.calc(params);assert.ok(Number.isFinite(v.value),m.id);assert.ok(v.points.length>1&&v.points.every(row=>row.every(Number.isFinite)),m.id);}
});
test("All published routes have official home link, attribution and no missing text",()=>{
 for(const route of ["","learn","explore","lab","analyze","reference","reactions","paths","search","rights",...s.models.map(m=>"explore/"+m.id),...s.topics.map(t=>"learn/"+t.id)]){
  const html=s.page(route,r=>"/"+(r?r+"/":""));assert.ok(html.includes('class="brand" href="/"'),route);assert.match(html, /<a href="https:\/\/drpouyahosseini\.github\.io\/">Dr\. Pouya Hosseini<\/a>/, route);assert.ok(!html.includes(">undefined<"),route);assert.ok(!html.includes('href="undefined"'),route);
 }
});
test("Prior license notices and explicit rights scope",()=>{
 const rights=read("RIGHTS.md","utf8"),lic=read("LICENSING.md","utf8");
 assert.ok(rights.includes("9261f6224862e2bbecec061eefa8adcdeb62066d"));
 for(const p of ["src/pwa.js","src/pwa-worker.js","build-icons.mjs"])assert.ok(rights.includes(p));
 assert.ok(lic.includes("MIT")&&lic.includes("CC BY 4.0"));assert.ok(rights.includes("Existing grants")||rights.includes("existing MIT and CC BY grants"));
});

test("Named official project credit and legacy grants preserved",()=>{const rights=read('RIGHTS.md','utf8'),license=read('LICENSE','utf8'),content=read('LICENSE-CONTENT.md','utf8');assert.match(rights,/Project creator and maintainer: Dr\. Pouya Hosseini/);assert.match(rights,/861e72faec83be7405735c2fa9105e90348492a6/);assert.match(rights,/5d605d033ec546968ccca59549503d58d55d9b7e/);assert.match(license,/Permission is hereby granted/);assert.match(content,/CC BY 4\.0/);assert.match(s.page('rights',r=>'/'+r+'/'),/Created by Dr\. Pouya Hosseini/);assert.match(s.page('',r=>'/'+r+'/'),/created and maintained by/);});

test("Absolute-value fences are paired and isolated from adjacent fractions and radicals",()=>{
 for(const id of ["cottrell","cv","levich","faraday","faradaic-efficiency","gas-yield","ratio-uncertainty","kl"]){
  const html=s.mathSpecs[id],stretch=id==="ratio-uncertainty"?"true":"false";
  assert.ok(html.includes('<mrow><mo fence="true" form="prefix" stretchy="'+stretch+'" lspace="0em" rspace="0em">|</mo>'),id);
  assert.ok(html.includes('<mo fence="true" form="postfix" stretchy="'+stretch+'" lspace="0em" rspace="0em">|</mo></mrow>'),id);
  assert.ok(!html.includes("<mo>|</mo>"),id);
 }
 const lesson=s.page("learn/diffusion",r=>"/"+(r?r+"/":""));
 assert.ok(lesson.includes(s.mathSpecs.cottrell));
 assert.ok(s.mathSpecs.cottrell.includes("<msqrt>"));
});

test("Entire model equation catalog uses explicit paired absolute-value fences",()=>{
 for(const [id,html] of Object.entries(s.mathSpecs)){
  assert.ok(!/<mo\b[^>]*>\s*\|\s*<\/mo>/.test(html.replace(/<mo fence="true" form="(?:prefix|postfix)" stretchy="(?:true|false)" lspace="0em" rspace="0em">\|<\/mo>/g,"")),id);
  assert.ok(!/<mi>\|[^<]+\|<\/mi>/.test(html),id);
 }
 const lesson=s.page("learn/cv-method",r=>"/"+(r?r+"/":""));
 assert.ok(lesson.includes(s.mathSpecs.cv));
});
