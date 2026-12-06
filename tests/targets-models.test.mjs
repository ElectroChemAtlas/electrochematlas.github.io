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
