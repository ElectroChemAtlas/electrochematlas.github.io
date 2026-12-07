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
  const html=s.page(route,r=>"/"+(r?r+"/":""));assert.ok(html.includes('class="brand" href="/"'),route);assert.ok(html.includes('https://drpouyahosseini.github.io/'),route);assert.ok(!html.includes(">undefined<"),route);assert.ok(!html.includes('href="undefined"'),route);
 }
});
test("Prior license notices and explicit rights scope",()=>{
 const rights=read("RIGHTS.md","utf8"),lic=read("LICENSING.md","utf8");
 assert.ok(rights.includes("9261f6224862e2bbecec061eefa8adcdeb62066d"));
 for(const p of ["src/pwa.js","src/pwa-worker.js","build-icons.mjs"])assert.ok(rights.includes(p));
 assert.ok(lic.includes("MIT")&&lic.includes("CC BY 4.0"));assert.ok(rights.includes("Existing grants")||rights.includes("existing MIT and CC BY grants"));
});

test("Named official project credit and legacy grants preserved",()=>{const rights=read('RIGHTS.md','utf8'),license=read('LICENSE','utf8'),content=read('LICENSE-CONTENT.md','utf8');assert.match(rights,/Project creator and maintainer: Dr\. Pouya Hosseini/);assert.match(rights,/861e72faec83be7405735c2fa9105e90348492a6/);assert.match(rights,/5d605d033ec546968ccca59549503d58d55d9b7e/);assert.match(license,/Permission is hereby granted/);assert.match(content,/CC BY 4\.0/);assert.match(s.page('rights',r=>'/'+r+'/'),/Created by Dr\. Pouya Hosseini/);assert.match(s.page('',r=>'/'+r+'/'),/created and maintained by/);});
