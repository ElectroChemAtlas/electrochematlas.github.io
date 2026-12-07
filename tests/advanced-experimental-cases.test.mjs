import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const e=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),e);
const s=vm.runInContext("({experimentalCases,ecCaseData,ecCaseWindow,ecCaseAnalyze,ecCasePlot,ecCaseFitMarkup,ecCaseSettingsMarkup,kgRegistry,kgSearchExtras,page,wsAnalyze,wsParse,wsCSV,impedance,wsEisFit,wsModes,F,fvDomains})",e);
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),a+" vs "+b);
const cs=s.experimentalCases,ids=["impedance","double-layer-charging","reference-scale","faradaic"];
test("All seven cases remain registered; four added cases render and analyze every matched interval",()=>{
 assert.equal(Object.keys(cs).length,7);
 const g=s.kgRegistry();
 for(const id of ids){
  const c=cs[id],d=s.ecCaseData(c),before=JSON.stringify(d.observed);
  assert.ok(c.literature.length&&c.hypotheses.length>=3&&c.limitations.length>200);
  assert.equal(d.observed.length,d.derived.length);
  assert.equal(JSON.stringify(d),JSON.stringify(s.ecCaseData(c)));
  assert.ok(g.nodes.has("case:"+c.id));
  for(const link of c.links)assert.ok(g.adjacency.get("case:"+c.id).some(x=>x.id===link));
  for(const w of c.windows)for(const derived of [false,true]){
   const a=s.ecCaseAnalyze(c,d,w.id,derived),headers=derived?(d.derivedHeaders||d.headers):d.headers;
   assert.ok(a.rows.every(r=>r.length===headers.length&&r.every(Number.isFinite)));
   assert.ok(a.result.out.every(r=>r.every(Number.isFinite)));
   assert.ok(!/NaN|Infinity|undefined/.test(s.ecCaseFitMarkup(c,d,w.id,derived)));
   const parsed=s.wsParse(s.wsCSV(headers,a.rows),headers.length,true);
   assert.equal(JSON.stringify(parsed),JSON.stringify(a.rows));
   if(Object.hasOwn(s.wsModes,c.mode)){
    const settings=Object.fromEntries([...s.ecCaseSettingsMarkup(c.mode,a.settings).matchAll(/data-ec-setting="([^"]+)">([^<]+)<\/dd>/g)].map(([,k,v])=>[k,Number(v)]));
    assert.equal(s.wsAnalyze(c.mode,parsed,settings).summary,a.result.summary);
   }
  }
  assert.equal(JSON.stringify(d.observed),before);
  assert.ok(!/NaN|Infinity|undefined/.test(s.ecCasePlot(d,true)));
  for(const url of [r=>"/"+(r?r+"/":""),r=>"#/"+r]){
   const h=s.page("learn/"+id,url);assert.equal(h.split('id="experimental-case"').length,2);assert.ok(h.includes('data-ec-control hidden'));assert.ok(h.includes(c.literature[0][1]));
  }
  assert.ok(s.kgSearchExtras().some(r=>r[5]==="experimental-case"&&r[0]==="learn/"+id));
 }
});
test("Impedance: identical transfer functions for coincident relaxations, different repeat states",()=>{
 const c=cs.impedance,d=s.ecCaseData(c);
 for(const [f,re,im] of d.observed){
  const a=s.impedance(f,10,40,250,"Rs + (R ∥ C)"),b=s.impedance(f,0,60,1e4/60,"R ∥ C");
  near(a[0]+b[0],re);near(a[1]+b[1],im);
 }
 const first=s.wsEisFit(d.observed),repeat=s.wsEisFit(d.derived);
 near(first.rs,10,1e-3);near(first.r,100,1e-3);near(first.c,100,1e-3);
 near(repeat.r,150,1e-3);near(repeat.c,100,1e-3);
 assert.notEqual(d.derivedLabel,"Derived trace");
 assert.ok(d.controlRows.every(row=>row[1]!==row[2]));
});
test("Capacitance: signed half-difference, matched rates, explicit normalized units",()=>{
 const c=cs["double-layer-charging"],d=s.ecCaseData(c);
 for(let k=0;k<d.observed.length;k++){
  const [v,af,ar,bf,br]=d.observed[k],a=d.derived[k];
  near((af-ar)/2,10*v);near((bf-br)/2,20*v);near((a[1]-a[2])/2,20*v);near((a[3]-a[4])/2,40*v);
 }
 for(const w of c.windows){assert.ok(s.ecCaseAnalyze(c,d,w.id).result.summary.includes("A: 10 µF"));assert.ok(s.ecCaseAnalyze(c,d,w.id,true).result.summary.includes("B: 40 µF/cm²"));}
 assert.notDeepEqual(d.headers,d.derivedHeaders);
 assert.equal(s.ecCasePlot(d,true),s.ecCasePlot(d,false),"Never overlay different current units");
});
test("Reference drift: constant calibrated offset changes neither peak separation nor integrated current",()=>{
 const c=cs["reference-scale"],d=s.ecCaseData(c);
 for(let k=0;k<d.observed.length;k++){
  const [t,v,i]=d.observed[k],a=d.derived[k],b=d.repeat[k];near(a[0],t);near(a[1],v-.04);near(a[2],i);near(a[1],b[1]);near(a[2],b[2]);
 }
 const a=s.ecCaseAnalyze(c,d,"cycle"),b=s.ecCaseAnalyze(c,d,"cycle",true);
 for(let k=0;k<a.result.out.length;k++){near(a.result.out[k][4],b.result.out[k][4]);near(a.result.out[k][5],b.result.out[k][5]);}
 const separation=rows=>Math.abs(rows.reduce((a,b)=>a[2]>b[2]?a:b)[1]-rows.reduce((a,b)=>a[2]<b[2]?a:b)[1]);
 near(separation(d.observed),separation(d.derived));
});
test("Product recovery: 60% apparent, 80% conditional, independent standard uncertainty and no clipping",()=>{
 const c=cs.faradaic,d=s.ecCaseData(c),a=s.ecCaseAnalyze(c,d,"all"),b=s.ecCaseAnalyze(c,d,"all",true);
 for(let k=0;k<4;k++){
  near(a.result.out[k][2],60);near(b.result.out[k][2],80);near(b.result.out[k][4],20);
  near(a.result.out[k][3],60*Math.sqrt(.01**2+.02**2));near(b.result.out[k][3],80*Math.sqrt(.01**2+.02**2+(.03/.75)**2));
  near(b.rows[k][1],d.observed[k][1]/.75);
 }
 assert.ok(b.result.summary.includes("80 ± 3.67 percentage points"));
});

test("Nyquist teaching geometry uses equal physical scales without clipping either spectrum",()=>{
 const d=s.ecCaseData(cs.impedance);
 assert.equal(d.equalScale,true);
 for(const rows of [d.observed,[...d.observed,...d.derived]]){
  const xs=rows.map(r=>r[1]),ys=rows.map(r=>-r[2]);
  const xRange=[Math.min(...xs)-1,Math.max(...xs)+1],yRange=[Math.min(...ys)-1,Math.max(...ys)+1];
  const a=s.fvDomains({xRange,yRange,equalScale:true});
  near((a.xRange[1]-a.xRange[0])/275,(a.yRange[1]-a.yRange[0])/150,1e-12);
  assert.ok(rows.every(r=>r[1]>=a.xRange[0]&&r[1]<=a.xRange[1]&&-r[2]>=a.yRange[0]&&-r[2]<=a.yRange[1]));
  const original=s.fvDomains({xRange,yRange});assert.equal(JSON.stringify(original),JSON.stringify({xRange,yRange}));
 }
 assert.ok(s.ecCasePlot(d,true).includes("Equal impedance scale"));
});
