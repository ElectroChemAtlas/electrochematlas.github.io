import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({wsMechanisms,mpTrace,mpValidatePath,mpSpecies,mpParse,mpSum,mpSVG,page})",env);
const cases=[["orr-chemistry","associative",-4,1],["orr-chemistry","peroxide",-2,1],["orr-chemistry","dissociative",-4,2],["orr-chemistry","sequential",-4,1],["oer","aem",4,1],["her","volmer-heyrovsky",-2,1],["her","volmer-tafel",-2,2],["hor","tafel-volmer",2,2],["hor","heyrovsky-volmer",2,1]];
for(const [id,path,e,sites] of cases)for(const m of ["acid","alkaline"])test(id+" "+path+" "+m,()=>{
 const t=s.mpTrace(id,path,m);
 assert.equal(t.net["e⁻"],e);assert.equal(t.sites,sites);
 assert.equal(t.rows.at(-1).after["*"],sites);
 assert.equal(Object.keys(t.rows.at(-1).after).length,1);
 for(const [i,r] of t.rows.entries()){
  assert.deepEqual(s.mpSum(r.left),s.mpSum(r.right));
  assert.equal(s.mpSum(r.before)[3],sites);
  if(i)assert.deepEqual(r.before,t.rows[i-1].after);
  assert.match(s.mpSVG(r,m),/<svg.*role="img"/);assert.match(s.mpSVG(r,m,true),/viewBox="0 0 220 450"/);assert.match(s.mpSVG(r,m,true),/translate\(0 238\)/);
 }
 if(id==="orr-chemistry")assert.equal(t.net[m==="acid"?"H⁺":"OH⁻"],m==="acid"?e:path==="peroxide"?1:4);
 if(id==="oer")assert.equal(t.net[m==="acid"?"H⁺":"OH⁻"],m==="acid"?4:-4);
 if(id==="her"||id==="hor")assert.equal(t.net[m==="acid"?"H⁺":"OH⁻"],m==="acid"?e:-e);
});
test("Explicit species atoms match geometry and bond endpoints exist",()=>{
 for(const [k,v] of Object.entries(s.mpSpecies)){
  for(const [i,atom] of ["H","O"].entries())assert.equal(v[4].filter(x=>x[0]===atom).length,v[i],k);
  for(const [a,b] of v[5])assert.ok(a>=0&&b>=0&&a<v[4].length&&b<v[4].length&&a!==b,k);
 }
});
test("Reject unknown labels, unbalanced step, invalid inventory and discontinuous path",()=>{
 assert.throws(()=>s.mpParse("X + * → O*"),/Unknown/);
 assert.throws(()=>s.mpSum({"*":-1}),/Invalid/);
 assert.throws(()=>s.mpTrace("orr-chemistry","missing","acid"),/Unsupported/);
 assert.throws(()=>s.mpTrace("her","volmer-tafel","neutral"),/Unsupported/);
 const p=s.wsMechanisms.her.paths[0];
 assert.throws(()=>s.mpValidatePath("her",{...p,steps:[p.steps[1],p.steps[0]]},"acid"),/Unavailable/);
 assert.throws(()=>s.mpValidatePath("her",{...p,steps:[{name:"bad",equations:["* → H*","* → H*"]}]},"acid"),/Unbalanced/);
 assert.throws(()=>s.mpValidatePath("her",{...p,steps:[p.steps[0]]},"acid"),/regenerate/);
});
test("Mechanism library and four lessons render one player, source links and offline routes",()=>{
 for(const r of ["mechanism-library",...Object.keys(s.wsMechanisms).map(k=>"learn/"+k)]){
  const h=s.page(r,x=>"#/"+x);
  assert.equal((h.match(/class="science-figure mechanism-player"/g)||[]).length,1);
  assert.match(h,/id="mp-path"/);assert.match(h,/class="mp-diagram"/);
  assert.match(h,/Independent scientific review pending/);
 }
});
