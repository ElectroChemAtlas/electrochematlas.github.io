import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({kineticDiffusionCV,kineticSurfaceCV,reversibleSweep,wsDefaults,wsExperiments,wsSim,wsAnalyze,wsModes,F,R,peak})",env);
const d=s.wsDefaults(s.wsExperiments.find(e=>e.id==="cv-kinetic")),g=s.wsDefaults(s.wsExperiments.find(e=>e.id==="cv-surface-kinetic"));
const near=(a,b,tol)=>assert.ok(Math.abs(a-b)<=tol,a+" != "+b+" (tol "+tol+")");
const maxAbs=r=>Math.max(...r.map(x=>Math.abs(x[2])));
const rel=(a,b,tol)=>near(a/b,1,tol);
test("C1 reversible limit: Randles–Sevcik peak, ~2.218 RT/nF separation, independent Abel boundary solution",()=>{
 const p={...d,halfSteps:1200,logK0:1},r=s.kineticDiffusionCV(p),ref=s.reversibleSweep(p.scan,p.area,p.conc,p.diff,p.n,p.temperature,p.halfSteps);
 rel(maxAbs(r.rows),s.peak(p.scan,p.area,p.conc,p.diff,p.n,p.temperature),.012);
 assert.ok(r.peaks.resolved);
 near(r.peaks.separation/r.thermal,2.218,.16);
 const error=Math.max(...r.rows.map((x,i)=>Math.abs(x[2]-ref[i][2])));
 assert.ok(error/maxAbs(ref)<.012);
});
test("C1 finite-rate flux satisfies independent BV boundary and Abel concentration recurrence",()=>{
 const p={...d,alphaC:.37,halfSteps:300},a=s.kineticDiffusionCV(p),initial=a.rows[0][3],scale=p.n*s.F*p.area*p.conc*1e-3*Math.sqrt(p.diff*p.scan/a.thermal);
 for(let i=1;i<a.rows.length;i++){
  const [t,E,I,red,Q]=a.rows[i],eta=E/a.thermal;
  const jBV=a.kappa*(Math.exp(-p.alphaC*eta)*(1-red)-Math.exp((1-p.alphaC)*eta)*red);
  near(-I/scale,jBV,2e-8);
  assert.ok(red>=0&&red<=1);
  near(Q-a.rows[i-1][4],I*a.dt/1000,1e-13);
  if(i%97===0){
   let redIndependent=initial;
   for(let j=1;j<=i;j++)redIndependent+=-a.rows[j][2]/scale*2/Math.sqrt(Math.PI)*(Math.sqrt((i-j+1)*a.dt*p.scan/a.thermal)-Math.sqrt((i-j)*a.dt*p.scan/a.thermal));
   near(red,redIndependent,2e-10);
  }
 }
});
test("C1 grid refinement and scan-rate similarity",()=>{
 const p={...d,logK0:-2,halfSteps:600},a=s.kineticDiffusionCV(p),b=s.kineticDiffusionCV({...p,halfSteps:1200});
 assert.ok(Math.max(...a.rows.map((x,i)=>Math.abs(x[2]-b.rows[2*i][2])))/maxAbs(b.rows)<.008);
 const c=s.kineticDiffusionCV({...p,scan:4*p.scan,logK0:p.logK0+Math.log10(2)});
 rel(c.psi,a.psi,1e-12);rel(maxAbs(c.rows),2*maxAbs(a.rows),1e-12);
 const slower=s.kineticDiffusionCV({...p,logK0:-3,thermalSpan:24});
 const faster=s.kineticDiffusionCV({...p,logK0:0,thermalSpan:24});
 assert.ok(slower.peaks.resolved&&faster.peaks.resolved&&slower.peaks.separation>faster.peaks.separation);
 const unresolved=s.kineticDiffusionCV({...d,logK0:-5,scan:1,diff:1e-4});
 assert.equal(unresolved.peaks.resolved,false);
});
test("C2 exact bin charge, coverage conservation and independent reversible analytical limit",()=>{
 const p={...g,logKs:4,halfSteps:1200},r=s.kineticSurfaceCV(p,true),a=s.kineticSurfaceCV(p),q=p.n*s.F*p.area*p.gamma*1e-9,thermal=s.R*p.temperature/(p.n*s.F),ip=q*p.scan/thermal/4*1000;
 rel(maxAbs(r.rows),ip,.001);rel(maxAbs(a.rows),ip,.002);
 const f0=1/(1+Math.exp(p.thermalSpan));
 for(const k of [r,a]){
  let Q=0;
  for(const [t,E,I,red,charge,end] of k.rows){assert.ok(red>=0&&red<=1);near(end-t,k.dt/2,1e-11);Q+=I*k.dt/1000;near(charge,Q,2e-13);near(charge,-q*(red-f0),2e-13);}
  near(k.capacity,q,1e-14);
 }
});
test("C2 finite rates: convergence, dimensionless similarity, slow peak separation",()=>{
 const p={...g,halfSteps:600,logKs:0},a=s.kineticSurfaceCV(p),b=s.kineticSurfaceCV({...p,halfSteps:1200});
 const err=Math.max(...a.rows.map((r,i)=>Math.abs(r[2]-(b.rows[2*i][2]+b.rows[2*i+1][2])/2)));
 assert.ok(err/maxAbs(b.rows)<.005);
 const c=s.kineticSurfaceCV({...p,scan:2*p.scan,logKs:p.logKs+Math.log10(2)});
 rel(c.kappa,a.kappa,1e-12);rel(maxAbs(c.rows),2*maxAbs(a.rows),1e-12);
 const slow=s.kineticSurfaceCV({...p,logKs:-1,thermalSpan:24}),fast=s.kineticSurfaceCV({...p,logKs:3,thermalSpan:24});
 assert.ok(slow.peaks.resolved&&fast.peaks.resolved&&slow.peaks.separation>fast.peaks.separation);
});
test("C1/C2 bounded numerical domains, finite extreme inputs, and transfer to CV analysis",()=>{
 for(const [solve,p,id] of [[s.kineticDiffusionCV,d,"cv-kinetic"],[s.kineticSurfaceCV,g,"cv-surface-kinetic"]]){
  for(const bad of [{alphaC:0},{scan:0},{n:1.5},{halfSteps:299},{halfSteps:300.5},{temperature:NaN},{thermalSpan:25}])assert.throws(()=>solve({...p,...bad}),/Invalid/);
  const a=solve({...p,alphaC:.8,temperature:333.15,thermalSpan:24,halfSteps:300,scan:.01,...(id==="cv-kinetic"?{logK0:1,diff:1e-7}:{logKs:4})});
  assert.ok(a.rows.every(r=>r.every(Number.isFinite)&&r[3]>=-1e-10&&r[3]<=1+1e-10));
  const result=s.wsSim(id,{...p,cap:0,noise:0});
  assert.ok(result.rows.every((r,i)=>r.length===result.columns.length&&r.every(Number.isFinite)&&(i===0||r[0]>result.rows[i-1][0])));
  const settings=Object.fromEntries(s.wsModes.cv.fields.map(([k,,v])=>[k,v]));
  const analysis=s.wsAnalyze("cv",result.transfer,settings);
  assert.match(analysis.summary,/Cathodic charge/);
 }
});
