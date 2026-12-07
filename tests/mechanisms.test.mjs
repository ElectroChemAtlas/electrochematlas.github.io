import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({wsMechanisms,mpTrace,mpValidatePath,mpSpecies,mpParse,mpSum,mpSVG,page,mpMedia,mpCompare,mpEnergy,mpEnergySVG,mpUserEnergy,reactionCatalog,reactionDetails,mpDelta,mpCardIcon})",env);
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
  for(const [i,atom] of [[0,"H"],[1,"O"],[6,"C"],[7,"N"],[8,"Cl"],[9,"S"],[10,"Li"],[11,"Cu"],[12,"I"]])assert.equal(v[4].filter(x=>x[0]===atom).length,v[i]||0,k);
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
test("Mechanism library and all twenty lessons render one player, source links and offline routes",()=>{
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
test("All 60 registered paths (73 medium combinations) are independently covered",()=>{
 const registry=Object.entries(s.wsMechanisms).flatMap(([id,d])=>d.paths.map(p=>id+"/"+p.id));
 const covered=[...cases,...expanded,...completion].map(([id,path])=>id+"/"+path);
 assert.deepEqual(registry.sort(),covered.sort());
 assert.equal(registry.length,60);
 assert.equal(Object.values(s.wsMechanisms).flatMap(d=>d.paths).reduce((n,p)=>n+s.mpMedia(p).length,0),73);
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

const completion=[
 ["oer","adjacent-oxygen",4,2,["acid","alkaline"]],["hpor","chemical-loss",0,0,["aqueous"]],
 ["co2rr","methane",-8,0,["acid"]],["co2rr","ethylene",-12,0,["acid"]],
 ["alcohol-oxidation","ethanol-acetate",4,0,["acid"]],["alcohol-oxidation","ethanol-complete",12,0,["acid"]],
 ["no3rr","nitrite-ammonium",-6,0,["acid"]],["nrr","ammonia",-6,0,["acid"]],
 ["chloride-oxidation","chlorine",2,0,["acid"]],["chloride-oxidation","hydrolysis",0,0,["acid"]],["chloride-oxidation","oxygen",4,0,["acid"]],
 ["formic-oxidation","direct",2,0,["acid"]],["formic-oxidation","indirect-co",2,2,["acid"]],["formic-oxidation","formate",2,0,["alkaline"]],
 ["co-reduction","methane",-6,0,["acid"]],["co-reduction","ethylene",-8,0,["acid"]],["co-reduction","ethanol",-8,0,["acid"]],
 ["ammonia-oxidation","nitrogen",6,0,["alkaline"]],["ammonia-oxidation","nitrite",6,0,["alkaline"]],["ammonia-oxidation","nitrate",8,0,["alkaline"]],
 ["urea-oxidation","complete",6,0,["alkaline"]],["urea-oxidation","carbonate",0,0,["alkaline"]],
 ["sulfite-oxidation","sulfite",2,0,["alkaline"]],["sulfite-oxidation","bisulfite",2,0,["acid"]],["sulfite-oxidation","oxygen",0,0,["aqueous"]],
 ["quinone-redox","hydroquinone",-2,0,["acid"]],["quinone-redox","semiquinone",-1,0,["aprotic"]],["quinone-redox","two-electron",-2,0,["aprotic"]],
 ["aprotic-oxygen","superoxide",-1,0,["aprotic"]],["aprotic-oxygen","association",0,0,["aprotic"]],["aprotic-oxygen","electroformation",-2,0,["aprotic"]],["aprotic-oxygen","disproportionation",-2,0,["aprotic"]],["aprotic-oxygen","charging",2,0,["aprotic"]],
 ["copper-deposition","cu2",-2,0,["aqueous"]],["copper-deposition","cu1-sequence",-2,0,["aqueous"]],["copper-deposition","cu1",-1,0,["aqueous"]],["copper-deposition","disproportionation",0,0,["aqueous"]],
 ["iodide-redox","triiodide",-2,0,["aqueous"]],["iodide-redox","association-sequence",-2,0,["aqueous"]],["iodide-redox","iodine",-2,0,["aqueous"]],["iodide-redox","association",0,0,["aqueous"]]
];
for(const [id,path,e,sites,media] of completion)test("Catalog "+id+"/"+path,()=>{
 const p=s.wsMechanisms[id].paths.find(x=>x.id===path);
 assert.deepEqual(Array.from(s.mpMedia(p)),media);
 for(const m of ["acid","alkaline","aprotic","aqueous"]){
  if(!media.includes(m)){assert.throws(()=>s.mpTrace(id,path,m),/Unsupported/);continue;}
  const t=s.mpTrace(id,path,m);assert.equal(t.net["e⁻"]||0,e);assert.equal(t.sites,sites);
  assert.equal(Object.keys(t.rows.at(-1).after).length,sites?1:0);
  for(const [i,r] of t.rows.entries()){
   assert.deepEqual(s.mpSum(r.left),s.mpSum(r.right));
   if(i)assert.deepEqual(r.before,t.rows[i-1].after);
   assert.match(s.mpSVG(r,m),/<svg.*role="img"/);assert.ok(!s.mpSVG(r,m).includes("undefined"));
  }
 }
});
test("Every catalog reaction and every published canonical equation is represented as an overall balance or step",()=>{
 assert.equal(s.reactionCatalog.length,20);
 assert.deepEqual(Object.keys(s.wsMechanisms).sort(),Array.from(s.reactionCatalog,r=>r[0]).sort());
 const normalize=eq=>JSON.stringify(Object.entries(s.mpDelta(...s.mpParse(eq))).sort(([a],[b])=>a.localeCompare(b)));
 for(const [id] of s.reactionCatalog){
  const eqs=new Set(s.wsMechanisms[id].paths.flatMap(p=>s.mpMedia(p).flatMap(m=>{const t=s.mpTrace(id,p.id,m);return [t.overall,...t.rows.map(r=>r.eq)].map(normalize);})));
  for(const [,eq] of s.reactionDetails[id].equations)assert.ok(eqs.has(normalize(eq)),id+" "+eq);
 }
});
test("User-entered thermodynamic bookkeeping: signs, chemical events, invalid and missing inputs",()=>{
 const a=s.mpUserEnergy("quinone-redox","two-electron","aprotic",{dU:.5,step0:-.3,step1:.7});
 assert.ok(Math.abs(a.g.at(-1)-1.4)<1e-12);
 const b=s.mpUserEnergy("hpor","chemical-loss","aqueous",{dU:2,step0:-1});assert.equal(b.g.at(-1),-1);
 const c=s.mpUserEnergy("ammonia-oxidation","nitrogen","alkaline",{dU:.5,step0:2});assert.equal(c.g.at(-1),-1);
 assert.throws(()=>s.mpUserEnergy("quinone-redox","two-electron","aprotic",{dU:0,step0:1}),/Supply every/);
 assert.throws(()=>s.mpUserEnergy("hpor","chemical-loss","aqueous",{dU:4,step0:1}),/Potential offset/);
});
