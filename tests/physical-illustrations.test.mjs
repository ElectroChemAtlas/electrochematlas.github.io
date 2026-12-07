import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({foundationVisuals,foundationLessons,foundationScenarioParameters,fvState,fvMarkup,fvCVSample,fvCursorSummary,models,topics,page,F,R,ref,reversibleSweep,productMoles})",e);
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),a+" vs "+b);
function state(id,overrides={}){
 const rec=s.foundationLessons[id],model=s.models.find(x=>x.id===rec.module.model),p={...s.foundationScenarioParameters(rec.module,rec.module.scenarios[0]),...overrides},result=model.calc(p);
 return s.fvState(id,p,result);
}
test("Ten model-linked visualizations cover exactly the existing deep lesson set and all 20 guided scenarios",()=>{
 assert.deepEqual(Object.keys(s.foundationVisuals).sort(),Object.keys(s.foundationLessons).sort());
 for(const [id,spec] of Object.entries(s.foundationVisuals)){
  const rec=s.foundationLessons[id],model=s.models.find(x=>x.id===spec.model);
  assert.equal(spec.model,rec.module.model);assert.equal(spec.model,s.topics.find(x=>x.id===id).tool);
  for(const scenario of rec.module.scenarios){
   const p=s.foundationScenarioParameters(rec.module,scenario),r=model.calc(p),v=s.fvState(id,p,r),html=s.fvMarkup(v);
   assert.ok(v.rows.every(x=>Number.isFinite(x.value)&&typeof x.unit==="string"),id);
   assert.ok(html.includes('model-scope')&&!/NaN|Infinity|undefined/.test(html),id);
   assert.ok(html.includes("Physical illustration"),id);
  }
  for(const url of [r=>"/"+(r?r+"/":""),r=>"#/"+r])assert.ok(s.page("learn/"+id,url).includes("The physical illustration follows the primary model parameters"),id);
 }
});
test("Charge partition, signed current conservation, equilibrium energy and reference conversion",()=>{
 let v=state("electron-balance",{I:0,eff:0});near(v.total,0);near(v.target,0);near(v.other,0);assert.ok(!/NaN|Infinity/.test(s.fvMarkup(v)));
 v=state("electron-balance",{I:10,t:100,eff:80});near(v.total,1);near(v.target,.8);near(v.other,.2);near(v.target+v.other,v.total);
 for(const I of [-5,0,5]){v=state("cell",{I});near(v.rows[0].value+v.rows[1].value,0);}
 for(const Q of [1e-10,.1,1,10,1e10]){v=state("electrochemical-potential",{Q,n:2});near(v.bars[0].value+v.bars[1].value,0);}
 for(const Q of [1e-10,1,1e10]){v=state("potential",{Q});near(v.logQ,Math.log10(Q));}
 for(const dir of ["Reference → RHE","RHE → reference"])for(const refkind of ["Measured offset","SHE","Ag/AgCl · saturated KCl"]){
  v=state("reference-scale",{dir,refkind,ph:7,T:298.15});near(v.eshe-v.eref,v.offset);near(v.erhe-v.eshe,v.phShift);
 }
});
test("Signed resistance and BV partial-current illustrations preserve limits and closure",()=>{
 for(const I of [-10,0,10])for(const prior of [0,50,100,150]){
  const v=state("ohmic",{I,prior,ru:10});near(v.bars[0].value-v.bars[1].value,v.bars[2].value);near(v.rows[0].value-v.rows[2].value,v.rows[3].value);
 }
 for(const eta of [-.5,-.05,-1e-12,0,1e-12,.05,.5])for(const a of [.01,.5,.99]){
  const v=state("exchange",{eta,a,T:298.15});near(v.bars[0].value+v.bars[1].value,v.bars[2].value);
  assert.ok(v.bars[0].value>0&&v.bars[1].value<0);
  if(eta===0){near(v.bars[0].value,-v.bars[1].value);near(v.bars[2].value,0);}
 }
});
test("Screening and diffusion spatial profiles retain physical boundaries and time scaling",()=>{
 for(const c of [.001,1,10,50]){
  const v=state("interface",{c});near(v.plot.series[0].points[0][1],1);near(v.plot.marker[1],1/Math.E);near(v.plot.marker[0],v.rows[1].value);near(v.plot.series[0].points.at(-1)[1],Math.exp(-5));
 }
 for(const t of [.001,1,100])for(const D of [1e-8,1.9e-5,.001]){
  const v=state("diffusion",{t,D}),[first,second]=v.plot.series;
  near(first.points[0][1],0);near(second.points[0][1],0);near(v.rows[2].value,2*v.rows[3].value);
  assert.ok(first.points.every(([x,y],k)=>x===second.points[k][0]&&y>=second.points[k][1]-1e-10&&y>=0&&y<=1));
 }
});
test("CV cursor uses exact existing waveform samples and preserves acquisition order",()=>{
 for(const v of [.001,.025,.1,10]){
  const a=state("cv-method",{v}),first=s.fvCVSample(a,0),vertex=s.fvCVSample(a,400),end=s.fvCVSample(a,800);
  assert.equal(a.series.length,801);near(first.e,end.e);near(first.e,-vertex.e);near(vertex.t,end.t/2);
  assert.equal(first.branch,"Initial state");assert.equal(vertex.branch,"Switching vertex");assert.equal(end.branch,"End of return sweep");
  assert.ok(a.series.every((row,i)=>i===0||row[0]>a.series[i-1][0]));
  for(const index of [0,200,400,600,800]){const x=s.fvCVSample(a,index);assert.deepEqual([x.t,x.e,x.i],Array.from(a.series[index]));const html=s.fvMarkup(a,index);assert.ok(!/NaN|Infinity|undefined/.test(html));assert.equal(html.split('class="fv-cv-item"').length,3); }
 }
});
