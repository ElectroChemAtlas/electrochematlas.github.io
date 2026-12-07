import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({wsMechanisms,mpTrace,mpValidatePath,mpSpecies,mpParse,mpSum,mpSVG,page,mpMedia,mpCompare,mpEnergy,mpEnergySVG})",env);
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
  for(const [i,atom] of [[0,"H"],[1,"O"],[6,"C"],[7,"N"]])assert.equal(v[4].filter(x=>x[0]===atom).length,v[i]||0,k);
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
test("Mechanism library and all ten lessons render one player, source links and offline routes",()=>{
 for(const r of ["mechanism-library",...Object.keys(s.wsMechanisms).map(k=>"learn/"+k)]){
  const h=s.page(r,x=>"#/"+x);
  assert.equal((h.match(/class="science-figure mechanism-player"/g)||[]).length,1);
  assert.match(h,/id="mp-path"/);assert.match(h,/class="mp-diagram"/);
  assert.match(h,/Independent scientific review pending/);
 }
});

const expanded=[
 ["hpor","hprr-cleavage",-2,2,["acid","alkaline"]],["hpor","hpor-oxygenated",2,1,["acid","alkaline"]],
 ["co2rr","co",-2,1,["acid"]],["co2rr","formic-acid",-2,1,["acid"]],
 ["co-oxidation","co-oh",2,2,["acid","alkaline"]],["alcohol-oxidation","methanol-co",6,2,["acid"]],
 ["no3rr","nitrite",-2,0,["acid"]],["no3rr","ammonium",-8,0,["acid"]],["no3rr","nitrogen",-10,0,["acid"]],["nrr","ammonium",-6,0,["acid"]]
];
for(const [id,path,e,sites,media] of expanded){
 test(id+" "+path+" explicit medium and element balance",()=>{
  const p=s.wsMechanisms[id].paths.find(x=>x.id===path);
  assert.deepEqual(Array.from(s.mpMedia(p)),media);
  if(!media.includes("alkaline"))assert.throws(()=>s.mpTrace(id,path,"alkaline"),/Unsupported/);
  for(const m of media){
   const t=s.mpTrace(id,path,m);
   assert.equal(t.net["e⁻"],e);assert.equal(t.sites,sites);
   assert.equal(Object.keys(t.rows.at(-1).after).length,sites?1:0);
   if(sites)assert.equal(t.rows.at(-1).after["*"],sites);
   for(const [i,r] of t.rows.entries()){
    assert.deepEqual(s.mpSum(r.left),s.mpSum(r.right));
    assert.equal(s.mpSum(r.before)[3],sites);
    if(i)assert.deepEqual(r.before,t.rows[i-1].after);
    assert.match(s.mpSVG(r,m),/<svg.*role="img"/);
   }
  }
 });
}
test("All 19 registered paths (31 medium combinations) are independently covered",()=>{
 const registry=Object.entries(s.wsMechanisms).flatMap(([id,d])=>d.paths.map(p=>id+"/"+p.id));
 const covered=[...cases,...expanded].map(([id,path])=>id+"/"+path);
 assert.deepEqual(registry.sort(),covered.sort());
 assert.equal(registry.length,19);
 assert.equal(Object.values(s.wsMechanisms).flatMap(d=>d.paths).reduce((n,p)=>n+s.mpMedia(p).length,0),31);
});
test("Comparison distinguishes stoichiometric identity from differing products",()=>{
 assert.equal(s.mpCompare("orr-chemistry","associative","sequential","acid").sameNet,true);
 assert.equal(s.mpCompare("orr-chemistry","associative","peroxide","acid").sameNet,false);
 assert.equal(s.mpCompare("co2rr","co","formic-acid","acid").sameNet,false);
});
test("Matched CHE profiles have correct independently calculated endpoints and potential slopes",()=>{
 const p={oh:1,o:2.6,ooh:4.2,U:0};
 for(const [id,path,sign,total] of [["orr-chemistry","associative",1,-4.916],["oer","aem",-1,4.916]]){
  const a=s.mpEnergy(id,path,"acid",p),b=s.mpEnergy(id,path,"acid",{...p,U:0.25});
  assert.ok(Math.abs(a.g.at(-1)-total)<1e-12);
  for(let i=0;i<a.delta.length;i++)assert.ok(Math.abs(b.delta[i]-a.delta[i]-sign*.25)<1e-12);
  assert.ok(Math.abs(a.delta.reduce((x,y)=>x+y,0)-total)<1e-12);
  assert.match(s.mpEnergySVG(a),/no activation barriers/);
 }
 const h=s.mpEnergy("her","volmer-heyrovsky","acid",{h:.1,U:-.1});
 assert.ok(Math.abs(h.g[1])<1e-12);assert.ok(Math.abs(h.g[2]+.2)<1e-12);
 assert.throws(()=>s.mpEnergy("orr-chemistry","peroxide","acid",p),/No matching/);
 assert.throws(()=>s.mpEnergy("oer","aem","alkaline",p),/No matching/);
 assert.throws(()=>s.mpEnergy("oer","aem","acid",{...p,U:NaN}),/finite/);
 assert.throws(()=>s.mpEnergy("oer","aem","acid",{...p,oh:20}),/domain/);
});
