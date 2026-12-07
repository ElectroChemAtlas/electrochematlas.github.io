import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({wsExperiments,wsModes,wsDefaults,wsSim,wsCell,wsAnalyze,wsParse,wsCSV,wsEisFit,wsMechanisms,impedance,levich,peak,cottrell,topics,models,page,sources,topicRefs,ATLAS_VERSION})",env);
const near=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<=tol,a+" != "+b);
const defaults=mode=>Object.fromEntries(s.wsModes[mode].fields.map(([k,,v])=>[k,v]));
test("All experiment and research links exist",()=>{
 assert.equal(s.wsExperiments.length,19);assert.equal(Object.keys(s.wsModes).length,8);
 for(const e of s.wsExperiments){assert.ok(s.topics.some(t=>t.id===e.lesson),e.lesson);if(e.model)assert.ok(s.models.some(m=>m.id===e.model),e.model);}
 for(const [route,marker] of [["virtual-lab",'id="virtual-workspace"'],["research",'id="advanced-analysis"'],["audit",s.topics.length+" article review records"]])assert.ok(s.page(route,r=>"/"+r+"/").includes(marker),route);
});
for(const e of s.wsExperiments){
 test("Virtual experiment finite, reproducible and responsive: "+e.id,()=>{
  const p=s.wsDefaults(e),r=s.wsSim(e.id,p),again=s.wsSim(e.id,p);
  assert.ok(r.rows.length>=80);assert.ok(r.rows.every(row=>row.length===r.columns.length&&row.every(Number.isFinite)));
  assert.equal(JSON.stringify(r.rows),JSON.stringify(again.rows));
  const noisy=s.wsSim(e.id,{...p,noise:3});assert.notEqual(JSON.stringify(r.rows),JSON.stringify(noisy.rows));
  assert.equal(r.points.length,r.rows.length);assert.equal(r.comparison.length,r.rows.length);
  assert.throws(()=>s.wsSim(e.id,{...p,noise:6}));
 });
}
test("CV forward cathodic peak and scan-rate square-root behavior",()=>{
 const e=s.wsExperiments[0],p={...s.wsDefaults(e),cap:0,ru:0},a=s.wsSim("cv",p),b=s.wsSim("cv",{...p,scan:4*p.scan});
 const m=r=>Math.abs(Math.min(...r.rows.map(x=>x[3])));
 near(m(b)/m(a),2,1e-8);near(m(a)/s.peak(p.scan,p.area,p.conc,p.diff,p.n,298.15),1,.015);
 assert.ok(Math.max(...a.rows.map(r=>r[3]))>0);
});
test("RDE limiting current and rotation scaling",()=>{
 const e=s.wsExperiments.find(e=>e.id==="rde"),p={...s.wsDefaults(e),rpm:400,ru:0},a=s.wsSim("rde",p),b=s.wsSim("rde",{...p,rpm:1600});
 near(Math.abs(b.rows.at(-1)[2]/a.rows.at(-1)[2]),2,.01);
 near(-a.rows.at(-1)[2],s.levich(p.rpm,p.n,p.diff,.01,p.conc)*p.area,.01);
});
test("RRDE ideal branch recovery and detector artifact bias",()=>{
 const e=s.wsExperiments.find(e=>e.id==="rrde"),p={...s.wsDefaults(e),frac:100,secondary:0,loss:0,recovery:100},a=s.wsSim("rrde",p);
 const fit=s.wsAnalyze("rrde",a.transfer,{...defaults("rrde"),N:p.collection});
 near(fit.out.at(-1)[5],2);near(fit.out.at(-1)[6],100);
 const b=s.wsSim("rrde",{...p,recovery:0}),v=s.wsAnalyze("rrde",b.transfer,{...defaults("rrde"),N:p.collection});
 near(v.out.at(-1)[5],4);
});
test("Tafel slope, sign and same-branch requirement",()=>{
 const p=defaults("tafel"),a=s.wsAnalyze("tafel",[[.06,1],[.12,10],[.18,100],[.24,1000]],p);
 assert.ok(a.summary.includes("60.000 mV/dec"),a.summary);near(a.out[2][3],0);
 assert.throws(()=>s.wsAnalyze("tafel",[[.06,1],[.12,-10],[.18,100]],p));
});
test("K-L recovery of known n and kinetic current",()=>{
 const p=defaults("kl"),data=[400,900,1600,2500,3600].map(rpm=>[rpm,1/(1/5+1/s.levich(rpm,4,p.D,p.nu,p.C))]),r=s.wsAnalyze("kl",data,p);
 assert.ok(r.summary.includes("Apparent n 4.000"),r.summary);assert.ok(r.summary.includes("|jk| 5.000"),r.summary);
});
test("CV signed charge split at a linear zero crossing",()=>{
 const p=defaults("cv"),a=s.wsAnalyze("cv",[[0,1,-1],[1,0,-1],[2,1,1]],p);
 near(a.out.at(-1)[4],-.00125);near(a.out.at(-1)[5],.00025);
 assert.throws(()=>s.wsAnalyze("cv",[[0,1,-1],[0,0,-1],[2,1,1]],p));
});
test("Cottrell regression recovers known diffusivity",()=>{
 const p=defaults("chrono"),d=2e-5,rows=[.25,1,4,9].map(t=>[t,-s.cottrell(t,p.area,p.C,d,p.n)]),a=s.wsAnalyze("chrono",rows,p);
 assert.ok(a.summary.includes("2.0000e-5"),a.summary);
});
test("Complex impedance recovery and invalid-input rejection",()=>{
 for(const [rs,r,c] of [[10,100,100],[2,40,25],[30,500,5]]){
 const rows=Array.from({length:51},(_,i)=>10**(-2+i*7/50)).map(f=>[f,...s.impedance(f,rs,r,c,"Rs + (R ∥ C)")]);
 const fit=s.wsEisFit(rows);near(fit.rs/rs,1,.005);near(fit.r/r,1,.005);near(fit.c/c,1,.005);assert.ok(fit.converged);
 }
 assert.throws(()=>s.wsEisFit([[1,1,1],[2,1,1],[3,1,1],[4,1,1],[5,1,1],[6,1,1]]));
});
test("Difference spectra invariant to reversed acquisition direction; overlay preserves raw",()=>{
 const p=defaults("spectra"),rows=[[1900,0,0],[2000,0,.01],[2100,0,0]],a=s.wsAnalyze("spectra",rows,p),b=s.wsAnalyze("spectra",rows.slice().reverse(),p);
 near(a.out.at(-1)[4],1);near(b.out.at(-1)[4],1);
 const v=s.wsAnalyze("overlay",[[0,1,2],[1,2,4],[2,3,6]],{scale:.5,offset:0});near(v.out[2][4],0);near(v.out[2][2],6);
});
test("Numeric-only CSV and valid RRDE rows",()=>{
 assert.throws(()=>s.wsParse("E,d,r\n0,-1,=1\n1,-2,1\n2,-3,1",3));
 assert.throws(()=>s.wsParse("E,d,r\n0,-1,0\n1,-2,0\n2,-3,NaN",3));
 const p=defaults("rrde"),v=s.wsAnalyze("rrde",[[.6,-1,.1],[.7,0,.1],[.8,-1,1]],p);
 assert.equal(v.out[0][7],1);assert.equal(v.out[1][7],0);assert.equal(v.out[2][7],0);
});
test("Complete mechanism player uses twenty source-linked reaction families",()=>{for(const id of Object.keys(s.wsMechanisms)){const h=s.page("learn/"+id,r=>"/"+r+"/");assert.ok(h.includes('class="science-figure mechanism-player"'),id);}assert.equal(Object.keys(s.wsMechanisms).length,20);for(const id of ['orr-chemistry','oer','her','hor','hpor','co2rr','co-oxidation','alcohol-oxidation','no3rr','nrr'])assert.ok(s.wsMechanisms[id],id);});
test("Targeted bibliography indices are valid",()=>{for(const [id,refs] of Object.entries(s.topicRefs)){assert.ok(s.topics.some(t=>t.id===id),id);assert.ok(refs.every(i=>Number.isInteger(i)&&s.sources[i]?.[1].startsWith("https://")),id);}});

// Priority A regression: preserve the numerical values that actually entered the calculation.
test("Research CSV round-trips finite numeric values without decimal truncation",()=>{
 const rows=[[.12345678901234567,-.9876543210987654],[1e-20,-0],[3.5200000000000005,1.2345678901234567]];
 const parsed=s.wsParse(s.wsCSV(["x","y"],rows),2);
 for(let i=0;i<rows.length;i++)for(let j=0;j<2;j++)assert.ok(Object.is(parsed[i][j],rows[i][j]),"row "+i+" column "+j);
});
test("RRDE numerical-zero rows are rejected individually, not a whole valid dataset",()=>{
 const p={...defaults("rrde"),floor:1e-15};
 const r=s.wsAnalyze("rrde",[[.7,-1,0],[.6,-1e-13,0],[.5,-2,0]],p);
 assert.equal(r.out.map(x=>x[7]).join(","),"1,0,1");
 assert.equal(r.points.length,2);
 assert.equal(s.wsCSV(r.headers,r.out).split("\n")[2].split(",").slice(5).join(","),",,0");
 assert.throws(()=>s.wsAnalyze("rrde",[[.7,-1e-13,0],[.6,-1e-14,0],[.5,-1e-15,0]],p),/numerical denominator guard/);
});
test("Cottrell regression with opposite signed slope withholds diffusivity",()=>{
 const a=s.wsAnalyze("chrono",[[.25,-1],[1,-2],[4,-3],[9,-4]],defaults("chrono"));
 assert.ok(a.summary.includes("Diffusivity inference withheld"));
 assert.ok(!a.summary.includes("Conditional D"));
});

test("Runtime release metadata matches package, lock, citation and rendered rights/footer",()=>{
 const p=JSON.parse(read("package.json","utf8")),l=JSON.parse(read("package-lock.json","utf8")),citation=read("CITATION.cff","utf8").match(/^version:\s*(\S+)\s*$/m)?.[1];
 for(const v of [p.version,l.version,l.packages[""].version,citation])assert.equal(v,s.ATLAS_VERSION);
 const h=s.page("rights",r=>"/"+r+"/");assert.ok(h.includes("version "+s.ATLAS_VERSION+", 2026"));assert.ok(h.includes("v"+s.ATLAS_VERSION+" · Scientific review pending"));
});

test('Redesigned cell schematics retain distinct working/reference/counter and ring channels',()=>{for(const exp of s.wsExperiments.slice(0,8)){const h=s.wsCell(exp.id,s.wsDefaults(exp));assert.match(h,/viewBox="0 0 480 380"/);assert.match(h,/<title>/);assert.match(h,/<desc>/);assert.match(h,/Reference/);assert.match(h,/Counter/);if(exp.id==='rrde'){assert.match(h,/BIPOTENTIOSTAT/);assert.match(h,/WE D/);assert.match(h,/WE R/);assert.match(h,/insulating gap/);}if(exp.id==='ir')assert.match(h,/not an ATR geometry/);if(exp.id==='cv-surface-kinetic')assert.match(h,/immobilized redox sites/);assert.ok(!h.includes('undefined'));}});
