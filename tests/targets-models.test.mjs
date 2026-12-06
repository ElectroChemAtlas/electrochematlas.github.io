import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const env=vm.createContext({});
for(const file of ["science","models"])vm.runInContext(readFileSync("src/"+file+".js","utf8"),env);
const {models,targetModelSpecs}=vm.runInContext("({models,targetModelSpecs})",env);
test("Exactly 80 distinct interactive models",()=>{assert.equal(models.length,80);assert.equal(new Set(models.map(m=>m.id)).size,80);assert.equal(targetModelSpecs.length,44);});
for(const [id,, , , ,fields,,,,,expected] of targetModelSpecs){
 test("Independent nominal benchmark and sweep: "+id,()=>{
  const m=models.find(x=>x.id===id),p=Object.fromEntries(fields.map(([k,,v])=>[k,v])),r=m.calc(p);
  assert.ok(Math.abs(r.value-expected)<=Math.max(1e-7,Math.abs(expected)*.005),r.value+" != "+expected);
  assert.ok(r.points.length>=60);assert.ok(r.points.every(row=>row.every(Number.isFinite)));
  assert.ok(r.points.some(row=>Math.abs(row[1]-r.points[0][1])>1e-10),"flat sweep "+id);
  for(const [key,,v,lo,hi] of fields){for(const x of [lo,hi]){const result=m.calc({...p,[key]:x});assert.ok(Number.isFinite(result.value),id+" boundary "+key);assert.ok(result.points.every(row=>row.every(Number.isFinite)),id+" boundary sweep "+key);}}
 });
}

test("Impedance model exports retain frequency and signed complex coordinates",()=>{
 for(const id of ["eis","cpe","warburg"]){
  const m=models.find(x=>x.id===id),p=Object.fromEntries(m.fields.map(([k,,v])=>[k,Array.isArray(v)?v[0]:v]));
  for(const view of id==="eis"?["Nyquist","Bode magnitude","Bode phase"]:[undefined]){
   const a=m.calc({...p,...(view?{view}:{})});assert.equal(a.exportColumns.join(","),"frequency_Hz,real_ohm,imag_ohm");assert.equal(a.exportRows.length,a.points.length);
   for(let i=0;i<a.points.length;i++){const [f,re,im]=a.exportRows[i];assert.ok(f>0&&Number.isFinite(re)&&Number.isFinite(im));if(i)assert.ok(f>a.exportRows[i-1][0]);
    const [x,y]=a.points[i];if(view==="Bode magnitude")assert.ok(Math.abs(y-Math.hypot(re,im))<1e-9);else if(view==="Bode phase")assert.ok(Math.abs(y-Math.atan2(im,re)*180/Math.PI)<1e-9);else{assert.equal(x,re);assert.equal(y,-im);}
   }
  }
 }
});
test("Beer–Lambert model admits the zero-absorber endpoint; kinetics log excludes equilibrium",()=>{
 const b=models.find(m=>m.id==="beer-lambert"),p=Object.fromEntries(b.fields.map(([k,,v])=>[k,v]));assert.equal(b.calc({...p,c:0}).value,0);assert.equal(b.calc({...p,eps:0}).value,0);
 const k=models.find(m=>m.id==="kinetics"),q=Object.fromEntries(k.fields.map(([id,,v])=>[id,Array.isArray(v)?v[0]:v]));const r=k.calc({...q,view:"Log magnitude"});assert.equal(r.scatter,true);assert.ok(r.points.every(([x,y])=>x!==0&&Number.isFinite(y)));assert.ok(r.points.some(([x])=>x<0)&&r.points.some(([x])=>x>0));
});
