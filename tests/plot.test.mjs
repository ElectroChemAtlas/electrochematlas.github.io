import test from "node:test";import assert from "node:assert/strict";import vm from "node:vm";import {readFileSync as read} from "node:fs";
const env=vm.createContext({});for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
const client=read("src/client.js","utf8");
vm.runInContext(client.slice(client.indexOf("function plotDomain("),client.indexOf("function mountModel(")),env);
const s=vm.runInContext("({plotDomain,plotTickLabels,plotViewRange,graph,wsSim,wsExperiments,wsDefaults,wsLabDiagnostics,rrde,wsPlot})",env);
const coords=html=>[...html.matchAll(/<polyline[^>]*points="([^"]+)"/g)].map(m=>m[1].split(" ").map(p=>p.split(",").map(Number)));
test("Near-constant series do not magnify floating-point differences",()=>{
 const v=[3.52,3.5199999999999996,3.5200000000000005];
 const [a,b]=s.plotDomain(Math.min(...v),Math.max(...v));assert.ok(b-a>.01);
 const html=s.graph({points:v.map((y,i)=>[i,y]),axes:["x","signal"]});
 const y=coords(html)[0].map(p=>p[1]);assert.ok(Math.max(...y)-Math.min(...y)<1e-6);
});
test("Distinct tick labels, even for small but real signal changes",()=>{
 for(const [a,b] of [[3.52,3.520001],[-.000001,-.00000099],[0,1e-10],[2,4]]){
  assert.equal(new Set(s.plotTickLabels(a,b)).size,5);
 }
 const range=s.plotDomain(3.52,3.520001);assert.equal(range[0],3.52);assert.equal(range[1],3.520001);
});
test("Default RRDE apparent n is a horizontal 3.52 line with physical ticks",()=>{
 const e=s.wsExperiments.find(e=>e.id==="rrde"),p=s.wsDefaults(e),r=s.wsSim(e.id,p),valid=r.rows.filter(r=>-r[1]>=.01&&r[2]>=0&&r[2]/p.collection<=-r[1]),values=valid.map(r=>s.rrde(r[1],r[2],p.collection).n);
 assert.ok(values.every(n=>Math.abs(n-3.52)<1e-12));assert.ok(Math.max(...values)-Math.min(...values)<1e-12);
 const html=s.wsLabDiagnostics(e,p,r).split('id="rrde-apparent-n"')[1];assert.ok(html.includes("3.520–3.520"));
 const y=coords(html)[0].map(p=>p[1]);assert.ok(Math.max(...y)-Math.min(...y)<1e-6);
 assert.deepEqual([...html.matchAll(/class="plot-y-tick"[^>]*>([^<]+)<\/text>/g)].map(m=>m[1]),["2","2.5","3","3.5","4"]);
});
test("Real synthetic variation and out-of-domain values remain visible",()=>{
 const e=s.wsExperiments.find(e=>e.id==="rrde"),p={...s.wsDefaults(e),noise:2},r=s.wsSim(e.id,p);
 const html=s.wsLabDiagnostics(e,p,r).split('id="rrde-apparent-n"')[1];const y=coords(html)[0]?.map(p=>p[1])||[...html.matchAll(/class="plot-sample"[^>]*cy="([^"]+)"/g)].map(m=>Number(m[1]));assert.ok(Math.max(...y)-Math.min(...y)>1);
 const bad=s.graph({points:[[0,1],[1,5]],axes:["x","Apparent n"],yDomain:[2,4]});assert.ok(bad.includes('>1</text>')&&bad.includes('>5</text>'));
 const peroxide=s.wsPlot([[0,24],[1,24.000000000000004]],["Potential (V)","Apparent peroxide (%)"]);assert.deepEqual([...peroxide.matchAll(/class="plot-y-tick"[^>]*>([^<]+)<\/text>/g)].map(m=>m[1]),["0","25","50","75","100"]);
});

test("Manual ranges, clipping and log axes are display-only",()=>{
 const data={points:[[1,10],[2,100],[3,1000]],axes:["x","y"]},before=JSON.stringify(data);
 const h=s.graph(data,null,false,{logX:false,logY:true,xRange:[1,3],yRange:[1,3]});assert.ok(h.includes("log₁₀ of numerical y"));assert.ok(h.includes("clipPath"));assert.equal(JSON.stringify(data),before);
 assert.throws(()=>s.graph({points:[[1,0],[2,2]],axes:["x","y"]},null,false,{logY:true}));
});

test("Rejected-sample scatter retains points without a connecting curve",()=>{const h=s.graph({points:[[1,2],[3,4]],axes:["x","y"],scatter:true});assert.equal((h.match(/class="plot-sample"/g)||[]).length,2);assert.equal(coords(h).length,0);});

test("Plot range rejects collapsed logarithmic transforms and overflowing spans",()=>{
 assert.throws(()=>s.plotViewRange([1e100,1e100*(1+Number.EPSILON)],true),/collapses/);
 assert.throws(()=>s.plotViewRange([-1e308,1e308],false),/overflows/);
 assert.equal(s.plotViewRange([1,100],true).join(","),"0,2");
 assert.throws(()=>s.graph({points:[[1,2],[2,3]],axes:["x","y"]},null,false,{xRange:[1,1]}),/finite positive spans/);
});

test("Scatter comparison does not draw a misleading line across missing samples",()=>{const h=s.graph({points:[[-1,2],[1,2]],axes:["x","y"],scatter:true},{points:[[-1,3],[1,3]]});assert.equal(coords(h).length,0);assert.equal((h.match(/class="plot-baseline-sample"/g)||[]).length,2);});
