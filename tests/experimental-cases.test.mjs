import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({experimentalCases,ecCaseData,ecCaseWindow,ecCaseAnalyze,ecCasePlot,ecCaseFitMarkup,ecCaseSettingsMarkup,kgRegistry,kgSearchExtras,kgURL,page,wsModes,wsAnalyze,wsParse,wsCSV,F,R})",e);
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),a+" vs "+b);
// Preserve the original three correction-case regressions; four new cases have their own tests.
const cs=Object.fromEntries(["cv-method","tafel-method","diffusion"].map(id=>[id,s.experimentalCases[id]])),g=s.kgRegistry(),serialize=x=>JSON.stringify(x);
test("Three staged case modules preserve canonical routes, source connections and full synthetic observations",()=>{
 assert.equal(Object.keys(cs).length,3);
 for(const [lesson,c] of Object.entries(cs)){
  assert.equal(lesson,c.lesson);assert.equal(c.kind,"experimental-case");assert.ok(c.hypotheses.length>=3&&c.limitations.length>200);
  for(const q of [c.decision,c.assessment])assert.ok(q.options.length===3&&q.correct>=0&&q.correct<q.options.length);
  const d=s.ecCaseData(c);
  assert.equal(serialize(d),serialize(s.ecCaseData(c)));assert.equal(d.observed.length,d.derived.length);
  assert.equal(serialize(d.headers),serialize(s.wsModes[c.mode].headers));
  assert.ok(d.observed.every(r=>r.length===d.headers.length&&r.every(Number.isFinite)));
  assert.ok(d.derived.every(r=>r.length===d.headers.length&&r.every(Number.isFinite)));
  for(const w of c.windows){
   const before=serialize(d.observed);
   const raw=s.ecCaseAnalyze(c,d,w.id),corrected=s.ecCaseAnalyze(c,d,w.id,true);
   assert.equal(raw.rows.length,corrected.rows.length);
   assert.equal(serialize(d.observed),before);
   assert.ok(raw.result.out.every(r=>r.every(Number.isFinite)));
   assert.ok(corrected.result.out.every(r=>r.every(Number.isFinite)));
   assert.ok(!/NaN|Infinity|undefined/.test(s.ecCaseFitMarkup(c,d,w.id,true)));
  }
  assert.ok(!/NaN|Infinity|undefined/.test(s.ecCasePlot(d,true)));
  assert.ok(g.nodes.has("case:"+c.id));
  assert.ok(g.adjacency.get(lesson).some(x=>x.id==="case:"+c.id));
  for(const id of c.links)assert.ok(g.adjacency.get("case:"+c.id).some(x=>x.id===id));
  for(const url of [r=>"/"+(r?r+"/":""),r=>"#/"+r]){
   const h=s.page("learn/"+lesson,url);assert.equal(h.split('id="experimental-case"').length,2);
   assert.ok(h.includes('data-foundation-kind="experimental-case"')&&h.includes('data-ec-control hidden'));
  }
  assert.ok(s.kgSearchExtras().some(r=>r[5]==="experimental-case"&&r[0]==="learn/"+lesson));
 }
});
test("CV preserves acquisition order and signed current; independently benchmark coordinate correction",()=>{
 const c=cs["cv-method"],d=s.ecCaseData(c);
 for(let k=0;k<d.observed.length;k++){
  const [t,e,i]=d.observed[k],a=d.derived[k];near(a[0],t);near(a[2],i);near(a[1],e-i*.180);
  if(k)assert.ok(t>d.observed[k-1][0]);
 }
 const sep=rows=>Math.abs(rows.reduce((a,b)=>a[2]>b[2]?a:b)[1]-rows.reduce((a,b)=>a[2]<b[2]?a:b)[1]);
 assert.ok(sep(d.observed)>sep(d.derived));
 assert.ok(Math.abs(sep(d.derived)-2.218*s.R*298.15/s.F)<.004);
 assert.ok(sep(d.repeat)<sep(d.observed));
 assert.equal(s.ecCaseAnalyze(c,d,"cycle").rows.length,501);
});
test("Tafel comparison retains the same current-density windows and recovers the independent 60 mV/dec reference",()=>{
 const c=cs["tafel-method"],d=s.ecCaseData(c);
 for(let k=0;k<d.observed.length;k++){
  const [eta,j]=d.observed[k];near(d.derived[k][1],j);near(d.derived[k][0],eta-j*.004);near(d.derived[k][0],.060*Math.log10(j/.001));
 }
 const slope=r=>{const a=r.out[0],b=r.out.at(-1);return 1000*(b[2]-a[2])/(b[0]-a[0]);};
 const low=s.ecCaseAnalyze(c,d,"low"),high=s.ecCaseAnalyze(c,d,"high"),lowCorrected=s.ecCaseAnalyze(c,d,"low",true),highCorrected=s.ecCaseAnalyze(c,d,"high",true);
 assert.equal(low.rows.length,61);assert.equal(high.rows.length,61);
 assert.ok(slope(high.result)>slope(low.result)&&slope(low.result)>60);
 near(slope(lowCorrected.result),60);near(slope(highCorrected.result),60);
 for(const [r,a] of [[low,lowCorrected],[high,highCorrected]])assert.equal(serialize(r.rows.map(x=>x[1])),serialize(a.rows.map(x=>x[1])));
});
test("Chrono matched blank preserves time, removes signed additive charge, and recovers independent Cottrell amplitude",()=>{
 const c=cs.diffusion,d=s.ecCaseData(c);
 for(let k=0;k<d.observed.length;k++){
  const [t,i]=d.observed[k],a=d.derived[k];near(t,d.controlRows[k][0]);near(a[0],t);near(a[1],i-d.controlRows[k][1]);
  const expected=-s.F*.196*.5*1e-3*Math.sqrt(1e-5/(Math.PI*t));near(a[1],expected);
 }
 const slope=r=>{const a=r.out[0],b=r.out.at(-1);return (b[2]-a[2])/(b[0]-a[0]);};
 const early=s.ecCaseAnalyze(c,d,"early"),late=s.ecCaseAnalyze(c,d,"late"),earlyDerived=s.ecCaseAnalyze(c,d,"early",true),lateDerived=s.ecCaseAnalyze(c,d,"late",true);
 assert.ok(Math.abs(slope(early.result)-slope(earlyDerived.result))>1e-4);
 near(slope(earlyDerived.result),slope(lateDerived.result));
 for(const a of [earlyDerived,lateDerived]){const inferred=Math.PI*(slope(a.result)*1e-3/(s.F*.196*.5*1e-6))**2;near(inferred,1e-5,1e-12);}
 assert.ok(Math.abs(slope(late.result)-slope(lateDerived.result))<1e-5);
});

test("Exported case CSV and visible exact settings reproduce identical results for every raw and derived interval",()=>{
 for(const c of Object.values(cs)){
  const data=s.ecCaseData(c);
  for(const w of c.windows)for(const derived of [false,true]){
   const original=s.ecCaseAnalyze(c,data,w.id,derived);
   const html=s.ecCaseSettingsMarkup(c.mode,original.settings);
   const copied=Object.fromEntries([...html.matchAll(/data-ec-setting="([^"]+)">([^<]+)<\/dd>/g)].map(([,k,v])=>[k,Number(v)]));
   assert.equal(serialize(copied),serialize(original.settings),c.id+" "+w.id+" "+derived+" exact settings");
   const exported=s.wsCSV(data.headers,original.rows),parsed=s.wsParse(exported,data.headers.length,true);
   const reproduced=s.wsAnalyze(c.mode,parsed,copied);
   assert.equal(reproduced.summary,original.result.summary,c.id+" "+w.id+" "+derived);
   assert.equal(serialize(reproduced.out),serialize(original.result.out),c.id+" "+w.id+" "+derived+" processed rows");
  }
 }
});
