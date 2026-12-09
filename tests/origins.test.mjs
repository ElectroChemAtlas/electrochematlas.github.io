import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const o=vm.runInNewContext(readFileSync("src/origins.js","utf8")+";origins");
const eq=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10*Math.max(Math.abs(a),Math.abs(b),1e-30),a+" != "+b);
const copy=o.copy;
test("site population and TOF are structurally degenerate",()=>{
 const p=o.defaults(),z=o.at(p,300);
 for(const [i,ratio] of [[0,2],[1,2],[5,4],[6,1],[29,1],[32,.5]])eq(o.at(o.experiment(p,i),300).Ik,z.Ik*ratio);
 for(const mode of ["kinetic","reactant","product-cap","combined"]){
  const q=copy(p);q.mode=mode;const b=o.experiment(q,6);
  for(const eta of [0,150,300,450,700])eq(o.at(q,eta).I,o.at(b,eta).I);
 }
});
test("analytical conductances and dimensions",()=>{
 const p=o.defaults(),z=o.at(p,300),q=copy(p);q.radius*=2;
 eq(o.at(q,300).Ik,4*z.Ik);eq(o.at(q,300).supply,2*z.supply);
 q.radius=p.radius;q.D*=2;eq(o.at(q,300).supply,2*z.supply);
 q.D=p.D;q.C*=2;eq(o.at(q,300).supply,2*z.supply);
 q.C=p.C;q.top.rough=10;eq(o.at(q,300).supply,z.supply);
 q.geometry="planar";const a=o.at(q,300);q.delta*=2;eq(o.at(q,300).supply,a.supply/2);
 q.geometry="sphere";eq(o.conductance(q,q.D),4*Math.PI*q.D*q.radius*1e-6);
 q.geometry="hemisphere";eq(o.conductance(q,q.D),2*Math.PI*q.D*q.radius*1e-6);
 q.geometry="rde";const r=o.conductance(q,q.D);q.rpm*=4;eq(o.conductance(q,q.D),r*2);
 q.geometry="recessed";assert.ok(o.conductance(q,q.D)<4*q.D*q.radius*1e-6);
});
test("alkaline OER stoichiometry and shared transport",()=>{
 const p=o.defaults();p.geometry="cylinder";p.mode="combined";p.side.tof=40;
 for(const eta of [0,100,300,500,700]){
  const z=o.at(p,eta);
  assert.ok(Math.abs(z.I-o.F*z.G*(p.C-z.cs))<=1e-12*z.supply);assert.ok(Math.abs(z.I-4*o.F*z.Gp*(z.cp-p.Cp))<=1e-12*Math.max(z.I,4*o.F*z.Gp*p.Cp));eq(z.I,4*o.F*z.rate);
  eq(z.I,z.contributions.reduce((a,b)=>a+b,0));
  assert.ok(z.cs>=0&&z.cs<=p.C&&z.I<=z.supply*(1+1e-10));
 }
 p.mode="product-cap";p.critical=p.Cp;eq(o.at(p,700).I,0);
 p.mode="reactant";p.C=0;eq(o.at(p,700).I,0);
 p.mode="kinetic";p.top.active=0;p.side.active=0;eq(o.at(p,700).I,0);
});
test("geometry and normalized currents; distinct surfaces",()=>{
 const p=o.defaults();p.geometry="cylinder";p.top.rough=2;p.side.rough=3;const z=o.at(p,300),r=p.radius*1e-6,h=p.height*1e-6;
 eq(z.geometry.areas[0],Math.PI*r*r);eq(z.geometry.areas[1],2*Math.PI*r*h);
 eq(z.accessible,2*Math.PI*r*r+3*2*Math.PI*r*h);
 eq(o.value(z,"foot","I"),z.I/z.geometry.foot*.1);
 p.top.tof=0;eq(o.at(p,300).contributions[0],0);
 p.geometry="porous";p.internal=5;p.internalSurface.active=1;assert.ok(o.at(p,300).contributions[2]>0);
 p.internalSurface.active=0;eq(o.at(p,300).contributions[2],0);
});
test("all reactions, geometries, modes and extreme parameter bounds remain finite",()=>{
 for(const rx of Object.keys(o.reactions))for(const geometry of o.geometries)for(const mode of o.modes){
  const p=o.defaults(rx);Object.assign(p,{geometry,mode,radius:.005,height:10000,internal:1000,D:1e-12,Dp:1e-12,C:2000,Cp:100,delta:.01});
  const q=o.validate(p);q.top.b=20;q.top.density=1e4;q.top.tof=1e5;q.top.rough=1000;
  const z=o.at(q,700);for(const n of [z.I,z.Ik,z.sites,z.supply,z.removal,z.rate,z.tof,z.total])assert.ok(Number.isFinite(n)&&n>=0);
 }
});

test("transient planar solver converges to Cottrell limit and conserves mass",()=>{
 const p=o.defaults();p.radius=1500;
 const opt={diffusionLimit:true,cells:240,steps:140,substeps:16};
 const a=o.planarTransient(p,opt),b=o.planarTransient(p,{...opt,cells:480,substeps:32});
 const u=a.rows.at(-1),v=b.rows.at(-1);
 assert.ok(Math.abs(v.I/v.cottrell-1)<.01);
 assert.ok(Math.abs(v.I/v.cottrell-1)<Math.abs(u.I/u.cottrell-1));
 assert.ok(Math.abs(b.massResidual/b.initialInventory)<1e-10);
 assert.ok(b.rows.every(z=>z.cs===0&&z.I>0&&z.total>=z.I));
 const q=copy(p);q.top.tof=0;const n=o.planarTransient(q,{steps:20,cells:40});
 assert.ok(n.rows.every(z=>z.I===0));
});
test("optical precursor model conserves productive, nonproductive and stored inventory",()=>{
 const a=o.precursor({sites:1e-12,formation:1,turnover:.5,loss:.1,step:5,relax:10});
 assert.ok(Math.abs(a.residual)<1e-24);
 assert.ok(a.rows.every(z=>z.theta>=0&&z.theta<=1));
 assert.ok(a.rows.slice(100).every(z=>z.I===0));
 assert.ok(a.rows[100].rate>0&&a.rows.at(-1).theta<a.rows[99].theta);
});

test("specialist markup uses unique identifiers and separate geometry control/figure",()=>{
 const context=vm.createContext({});
 vm.runInContext(readFileSync("src/origins.js","utf8"),context);
 vm.runInContext("const esc = s => String(s);",context);
 vm.runInContext(readFileSync("src/origins-ui.js","utf8"),context);
 const markup=vm.runInContext('originsMarkup(r=>"/"+r+"/")',context);
 const ids=[...markup.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 assert.match(markup,/<select id="oa-geometry">/);
 assert.match(markup,/<div id="oa-geometry-figure"><\/div>/);
});

test("live workbench keeps one plot and all original parameter controls",()=>{
 const context=vm.createContext({});
 vm.runInContext(readFileSync("src/origins.js","utf8"),context);
 vm.runInContext("const esc = s => String(s);",context);
 vm.runInContext(readFileSync("src/origins-ui.js","utf8"),context);
 const markup=vm.runInContext('originsMarkup(r=>"/"+r+"/")',context);
 assert.equal((markup.match(/id="oa-plot"/g)||[]).length,1);
 assert.equal((markup.match(/data-oa-field="/g)||[]).length,51);
 assert.equal((markup.match(/data-oa-guide="/g)||[]).length,4);
 assert.ok((markup.match(/class="oa-help"/g)||[]).length>=75);
 assert.match(markup,/id="oa-level"/);
 assert.match(markup,/aria-controls="oa-plot"/);
 assert.match(markup,/data-oa-tier="advanced"/);
 assert.ok(!markup.includes(">undefined<"));
});

test("Discover mode exposes all geometries and uses the existing numerical engine",()=>{
 const context=vm.createContext({});
 vm.runInContext(readFileSync("src/origins.js","utf8"),context);
 vm.runInContext("const esc = s => String(s);",context);
 vm.runInContext(readFileSync("src/origins-ui.js","utf8"),context);
 const markup=vm.runInContext('originsMarkup(r=>"/"+r+"/")',context);
 assert.match(markup,/id="od-landing"/);
 assert.match(markup,/id="od-discover"[^>]*hidden/);
 assert.match(markup,/id="oa-expert" hidden/);
 assert.match(markup,/id="od-plot"/);
 assert.match(markup,/id="od-interface"/);
 const checks=vm.runInContext(`(()=>{
  const p=origins.defaults("ORR");p.mode="reactant";
  const a=origins.at(p,300),q=origins.copy(p);q.radius*=2;
  const b=origins.at(q,300);
  const keys=[...Object.keys(origins.bounds),...Object.keys(origins.surfaceBounds)].filter(k=>k!=="activation");
  const sliders=keys.every(k=>{const [lo,hi]=origins.surfaceBounds[k]||origins.bounds[k];return [lo,hi,(lo+hi)/2].every(v=>Math.abs(odSlider(k,odSlider(k,v),true)-v)<=1e-8*Math.max(1,Math.abs(v)));});
  const relative=(x,y)=>Math.abs(x-y)<=1e-9*Math.max(Math.abs(x),Math.abs(y),1e-30);
  const rates=origins.geometries.every(geometry=>{const r=origins.defaults("ORR");r.geometry=geometry;r.internal=3;r.mode="reactant";const z=origins.at(r,400);return [0,1,2].every(i=>relative(odRealizedRate(r,z,i)*z.populations[i]*4*origins.F,z.contributions[i]));});
  return {sliders,rates,geometries:origins.geometries.every(k=>Object.hasOwn(odGeometryNames,k)),microSupply:relative(b.supply,2*a.supply),microDensity:relative(b.supply/b.geometry.foot,a.supply/a.geometry.foot/2),candidateSites:relative(odCandidateCounts(q,b)[0],4*odCandidateCounts(p,a)[0])};
 })()`,context);
 for(const [name,passed] of Object.entries(checks))assert.ok(passed,name);
});
