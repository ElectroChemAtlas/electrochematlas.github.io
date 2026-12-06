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

test("All 80 model controls: default plus each individual numeric endpoint and selection",()=>{
 const expected=new Map([["rrde:disk:1000000",/Expected cathodic/],["rrde:ring:-1000000",/Expected cathodic/],["rrde:N:100",/Collection fraction/],["atr-depth:n1:1.01",/Total internal reflection/],["atr-depth:n2:3.9",/Total internal reflection/],["atr-depth:angle:1",/Total internal reflection/],["xps-energy:hv:100",/energy reference/],["xps-energy:ke:2000",/energy reference/]]);
 let exercised=0,rejected=0;
 for(const m of models){const p=Object.fromEntries(m.fields.map(([k,,v])=>[k,Array.isArray(v)?v[0]:v]));
  for(const [k,,v,lo,hi] of m.fields)for(const x of Array.isArray(v)?v:[lo,hi]){
   const key=m.id+":"+k+":"+x,guard=expected.get(key);
   if(guard){assert.throws(()=>m.calc({...p,[k]:x}),guard,key);rejected++;continue;}
   const r=m.calc({...p,[k]:x});assert.ok(Number.isFinite(r.value)&&r.points.length>0&&r.points.every(row=>row.every(Number.isFinite)),key);exercised++;
  }
 }
 assert.equal(rejected,expected.size);assert.ok(exercised>350);
});
test("Selected thermodynamic, kinetic and transport endpoints lie within their plot domains",()=>{
 for(const [id,key,value,x] of [["nernst","Q",1e10,10],["reference","ph",-2,-2],["kinetics","eta",.5,.5],["levich","rpm",6000,6000]]){
  const m=models.find(m=>m.id===id),p=Object.fromEntries(m.fields.map(([k,,v])=>[k,Array.isArray(v)?v[0]:v])),r=m.calc({...p,[key]:value});assert.ok(r.points[0][0]<=x&&r.points.at(-1)[0]>=x,id);
 }
});
test("Surface redox capacitance has n² peak scaling and nonzero symmetric tails",()=>{
 const m=models.find(m=>m.id==="surface-capacitance"),p=Object.fromEntries(m.fields.map(([k,,v])=>[k,v]));const v=m.calc(p).value;
 assert.ok(Math.abs(m.calc({...p,n:2}).value/v-4)<1e-12);
 const a=m.calc({...p,n:4,T:273,eta:.25}).value,b=m.calc({...p,n:4,T:273,eta:-.25}).value;assert.ok(a>0);assert.equal(a,b);
 const cv=models.find(m=>m.id==="surface-cv"),q=Object.fromEntries(cv.fields.map(([k,,v])=>[k,v]));assert.ok(cv.calc({...q,n:4,T:273,eta:.25}).value>0);
});
