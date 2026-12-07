// Release-gate boundary sweep. Load the production declaration order rather than
// maintaining another manually synchronized VM dependency list.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const build=read("build.mjs","utf8");
const files=JSON.parse(build.match(/const files = (\[[^\n]+\]);/)[1]);
assert.equal(files.at(-1),"client");
const e=vm.createContext({});
vm.runInContext(files.slice(0,-1).map(f=>read("src/"+f+".js","utf8")).join("\n"),e);
const models=vm.runInContext("models",e);
// Intentional physical-domain violations with other inputs held at defaults.
const rejected=new Map([
 ["rrde:disk:1000000",/Expected cathodic disk/],["rrde:ring:-1000000",/Expected cathodic disk/],["rrde:N:100",/Collection fraction/],
 ["atr-depth:n1:1.01",/Total internal reflection/],["atr-depth:n2:3.9",/Total internal reflection/],["atr-depth:angle:1",/Total internal reflection/],
 ["xps-energy:hv:100",/Check the energy reference/],["xps-energy:ke:2000",/Check the energy reference/]
]);
test("Every standard model has a finite default and finite boundary/option results or an explicit known domain rejection",()=>{
 let checked=0,finite=0;const actual=new Set();
 for(const m of models){
  const defaults=Object.fromEntries(m.fields.map(([k,,v])=>[k,Array.isArray(v)?v[0]:v]));
  const check=r=>assert.ok(Number.isFinite(r.value)&&r.points?.length>0&&r.points.every(row=>row.every(Number.isFinite)),m.id);
  check(m.calc(defaults));
  for(const [k,,v,lo,hi] of m.fields){
   for(const value of new Set(Array.isArray(v)?v:[lo,hi])){
    if(value===undefined||value===defaults[k])continue;
    checked++;
    const key=m.id+":"+k+":"+value;
    if(rejected.has(key)){assert.throws(()=>m.calc({...defaults,[k]:value}),rejected.get(key),key);actual.add(key);}
    else{check(m.calc({...defaults,[k]:value}));finite++;}
   }
  }
 }
 assert.equal(actual.size,rejected.size,"Domain-rejection list requires explicit review when ranges change.");
 console.log("Boundary inventory: "+JSON.stringify({models:models.length,checked,finite,expectedRejections:actual.size}));
});
