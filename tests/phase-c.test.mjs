import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync as read} from "node:fs";
const env=vm.createContext({});
for(const file of ["science","models","content","field","curriculum","illustrations","data","research","research-data","research-analysis","research-methods","research-workspace","research-tasks","ir-tafel","ir-tafel-ui","home","library","advanced","render"])vm.runInContext(read("src/"+file+".js","utf8"),env);
const s=vm.runInContext("({cExperiments,cCases,wsDefaults,wsSim,wsAnalyze,wsCell,cCorrosion,cLocal,cOptical,cXrdPeaks,cDetector,cSpectralMapExport,F,R,libMethods,page})",env);
const p=id=>s.wsDefaults(s.cExperiments.find(e=>e.id===id));
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol,a+" != "+b);
test("All C3–C7 registry entries, finite signals, references, compatible transfer, and correct data lengths",()=>{
 assert.equal(s.cExperiments.length,11);assert.equal(s.cCases.length,5);
 for(const e of s.cExperiments){
  const r=s.wsSim(e.id,p(e.id));assert.equal(r.rows.length,r.points.length);
  assert.ok(r.rows.every((row,i)=>row.every(Number.isFinite)&&row.length===e.columns.length&&(i===0||row[0]>r.rows[i-1][0])),e.id);
  assert.ok(e.refs.length&&e.refs.every(x=>x[1].startsWith("https://")),e.id);
  if(e.method)assert.ok(s.libMethods.some(m=>m[0]===e.method),e.method);
  assert.match(s.wsCell(e.id,p(e.id)),/<svg/);
  const a=s.wsAnalyze("overlay",r.transfer,{scale:1,offset:0});assert.ok(a.points.length>0);
 }
 for(const v of s.cCases){const r=s.wsSim(v.id,{...p(v.id),...v.changes});assert.ok(r.rows.length>80);assert.ok(v.choices[v.answer]);}
 assert.match(s.page("virtual-lab",r=>"/"+r+"/"),/Guided virtual experiments/);
});
test("C3 mixed potential and Stern–Geary derivative, conditional mass rate and cap",()=>{
 const a=p("corrosion"),r=s.cCorrosion(a);near(r.E,a.corrE);near(r.j,a.corrJ);near(r.an(r.E)+r.jc(r.E),0);
 const h=1e-6,d=(r.an(r.E+h)+r.jc(r.E+h)-r.an(r.E-h)-r.jc(r.E-h))/(2*h)*1e-6;
 near(d*r.Rp,1,1e-8);
 near(r.rate,a.corrJ*1e-6*a.molMass/(a.n*s.F*a.density)*10*31557600,1e-12);
 const b=s.cCorrosion({...a,passive:3});near(b.j,3);near(b.an(b.E)+b.jc(b.E),0,1e-9);assert.ok(b.E>r.E);
});
test("C3 local wetting area and activity are independent; pA scaling",()=>{
 const a={...p("seccm"),activity:0,wetting:0,localJ:1,radiusNm:100};
 const r=s.cLocal(a,.25,0),b=s.cLocal({...a,radiusNm:200},.25,0);
 near(r.I,Math.PI*.1);near(b.I/r.I,4);
 const c=s.cLocal({...a,wetting:40},.25,0);near(c.I/r.I,1.96);near(c.intrinsic,r.intrinsic);
});
test("C4 normal dipole limit, p/s leakage, Raman distinct weighting, Beer–Lambert concentration and path",()=>{
 const a={...p("atr-seiras"),bandRatio:0,tiltDeg:0,shift:0};near(s.cOptical("atr-seiras",a,a.center,0),.5*a.amplitude*a.opticalGain);
 near(s.cOptical("atr-seiras",{...a,tiltDeg:90},a.center,0),0);
 const b={...p("pm-irras"),tiltDeg:90,shift:0},v=s.cOptical("pm-irras",b,b.center,0);near(v[0],0);near(v[1],.5*b.amplitude*b.polarLeak);
 const q=p("raman-sec");assert.ok(s.cOptical("raman-sec",q,q.ramanCenter,0)>0);
 const u=p("uvvis-nir"),ref=s.cOptical("uvvis-nir",u,480,0);near(s.cOptical("uvvis-nir",{...u,opticalC:2*u.opticalC},480,0),2*ref);near(s.cOptical("uvvis-nir",{...u,pathCm:2*u.pathCm},480,0),2*ref);
 assert.ok(s.cSpectralMapExport("uvvis-nir",u).split("\n").length===21*426+1);
});
test("C5 attenuation, Bragg shift, domain size broadening, XAS mixtures and EXAFS damping",()=>{
 const a={...p("xps-spectrum"),xpsDepth:0,chargeShift:0,noise:0},r=s.wsSim("xps-spectrum",a);assert.ok(r.rows.every(v=>v[3]===0));near(Math.max(...r.rows.map(v=>v[2])),1);
 const b=p("xrd-pattern"),x=s.cXrdPeaks(b,0),y=s.cXrdPeaks(b,1);
 near(x[0].angle,2*Math.asin(1.5406*Math.sqrt(3)/(2*b.lattice))*180/Math.PI);assert.ok(y[0].angle<x[0].angle);assert.ok(s.cXrdPeaks({...b,crystSize:5},0)[0].width>x[0].width);
 const c=s.wsSim("xas-edge",{...p("xas-edge"),xasMix:100,noise:0});assert.ok(c.rows.every(v=>v[2]===v[3]));
 const z=p("exafs-shell"),u=s.wsSim("exafs-shell",{...z,shellSigma:.001}),v=s.wsSim("exafs-shell",{...z,shellSigma:.02});assert.ok(Math.abs(v.rows.at(-1)[2])<Math.abs(u.rows.at(-1)[2]));
});
test("C6 charge, generated mass, Sauerbrey sign, detector recovery and downstream optical closure",()=>{
 const a=p("operando-sync"),r=s.wsSim("operando-sync",a),z=r.rows.at(-1),q=a.pulseI*1e-3*a.pulseTime/4,rec=a.detectorRecovery/100;
 near(z[5],q);near(z[6],q*a.dissolvePct/100*a.molMass/(a.n*s.F)*1e6,1e-8);near(z[7],q*(1-a.dissolvePct/100)/(4*s.F)*1e9,1e-7);
 near(z[8],z[6]*1000/(17.7*a.area),1e-8);near(z[11]+z[13],z[6]*1000*rec,1e-7);near(z[12]+z[14],z[7]*rec,1e-7);
 for(const v of r.rows){near(v[3]+v[4],v[1]);near(v[15],v[9]*1e-9/a.molMass/(a.flowMl/60000)*a.extinction*a.pathCm,1e-10);}
 const n=s.wsSim("operando-sync",{...a,detectorRecovery:0});assert.ok(n.rows.every(v=>v[9]===0&&v[10]===0&&v[15]===0));
 assert.throws(()=>s.wsSim("operando-sync",{...a,pulseI:5,pulseTime:120,dissolvePct:100,initialFilm:5}),/film inventory/);
});
