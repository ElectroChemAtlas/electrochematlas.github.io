import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"]) vm.runInContext(readFileSync("src/"+file+".js","utf8"),env);
const {reactionDetails,topics,models,page}=vm.runInContext("({reactionDetails,topics,models,page})",env);
const digits="₀₁₂₃₄₅₆₇₈₉";
function species(s){
  const m=s.match(/^(\d+)?(.*)$/);let count=Number(m[1]||1),formula=m[2],charge=0,atoms={};
  const ion=formula.match(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/);
  if(ion){let n=ion[1]?Number([...ion[1]].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("")):1;charge=n*(ion[2]==="⁺"?1:-1);formula=formula.slice(0,-ion[0].length);}
  if(formula==="e")return {charge:charge*count};
  let sites=(formula.match(/\*/g)||[]).length;
  formula=formula.replace(/\*/g,"").replace(/[₀-₉]/g,x=>String(digits.indexOf(x)));
  if(sites)atoms.site=sites*count;
  let parsed="";
  for(const a of formula.matchAll(/([A-Z][a-z]?)(\d*)/g)){parsed+=a[0];atoms[a[1]]=(atoms[a[1]]||0)+count*Number(a[2]||1);}
  assert.equal(parsed,formula,"Unknown formula "+s);
  atoms.charge=charge*count;return atoms;
}
function side(s){
 const sum={};for(const item of s.trim().split(" + "))for(const [k,v] of Object.entries(species(item.trim())))sum[k]=(sum[k]||0)+v;
 return sum;
}
function balanced(eq){
 const sides=eq.split(/→|⇌/);assert.equal(sides.length,2,eq);
 const [a,b]=sides.map(side);
 for(const k of new Set([...Object.keys(a),...Object.keys(b)]))assert.equal(a[k]||0,b[k]||0,eq+" balance "+k);
}
for(const [id,d] of Object.entries(reactionDetails)){
 test("Reaction atom, charge and site balance: "+id,()=>{for(const [,eq] of d.equations)balanced(eq);for(const [,acid,alk] of d.steps||[]){balanced(acid);balanced(alk);}});
}
test("Each quantitative model has native equation and definitions",()=>{
 for(const m of models){const html=page("explore/"+m.id,r=>"/"+r+"/");assert.ok(html.includes("<math"),m.id);assert.ok(html.includes("symbol-table"),m.id);assert.ok(html.includes('id="model"'),m.id);}
});
test("Every lesson renders a navigable reading workspace",()=>{
 for(const t of topics){const html=page("learn/"+t.id,r=>"/"+r+"/");assert.ok(html.includes("article-toc"),t.id);assert.ok(html.includes('id="references"'),t.id);assert.ok(html.includes("Independent scientific review pending"),t.id);if(t.tool)assert.ok(html.includes('data-article-model="'+t.tool+'"'),t.id);}
});
