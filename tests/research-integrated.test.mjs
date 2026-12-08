import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const env=vm.createContext({crypto:globalThis.crypto,TextEncoder,TextDecoder,ATLAS_VERSION:'0.8.0'});
for(const f of ['research-data','research-analysis','research-methods','research-workspace','research-tasks'])vm.runInContext(readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8'),env);
const R=vm.runInContext('atlasResearch',env),D=vm.runInContext('atlasData',env),analysis=vm.runInContext('rdAnalysis',env),demo=vm.runInContext('rdDemoData',env);
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const defs=(p,lo,hi)=>p.map((initial,i)=>({name:'p'+i,initial,lo:lo[i],hi:hi[i],log:false}));
async function dataset(kind){const d=demo(kind),text=[d.cols.map(x=>x[0]).join(','),...d.rows.map(r=>r.join(','))].join('\n');return D.importText({text,filename:kind+'.csv',origin:'synthetic',mapping:d.mapping,settings:{delimiter:',',header:true}});}
async function run(kind,settings={},channels={x:'c0',y:'c1',z:'c2',w:'c3'}){const d=await dataset(kind),dd=demo(kind);return analysis(D.rawView(d),kind,{start:0,endExclusive:dd.rows.length,channels,settings:{...dd.settings,...settings}});}
const value=(a,name)=>a.summary.find(x=>x.name===name)?.value;
test('independent replicates: sample SD, SEM and exact small-n interval',()=>{const s=R.stats([1,2,3,4,5]);near(s.mean,3);near(s.sd,Math.sqrt(2.5));near(s.sem,Math.sqrt(.5));near(s.ci95[1],3+2.7764451052*Math.sqrt(.5));assert.equal(R.stats([2]).ci95,null);assert.throws(()=>R.stats([1,null]));});
test('linear regression and explicit zero intercept',()=>{const a=R.linear([1,2,3,4],[3,5,7,9]);near(a.slope,2);near(a.intercept,1);near(a.rmse,0);near(R.linear([1,2,3],[2,4,6],{origin:true}).slope,2);assert.throws(()=>R.linear([1,1,1],[1,2,3]));});
test('ratio covariance propagation and invalid denominator',()=>{const a=R.ratio(2,4,.2,.4,0);near(a.value,.5);near(a.standardUncertainty,Math.sqrt(.005));near(R.ratio(2,4,.2,.4,.08).standardUncertainty,0);assert.throws(()=>R.ratio(2,0,.2,.4));});
test('polynomial baseline, degree two and anchor rank check',()=>{const x=[0,1,2,3,4],y=x.map(v=>2+3*v+4*v*v);const q=R.polynomial(x,y,[0,1,3,4],2);q.prediction.forEach((v,i)=>near(v,y[i]));assert.throws(()=>R.polynomial([0,0,0],[1,2,3],[0,1,2],2));});
test('Savitzky-Golay quadratic reproduction, median spike, irregular grid rejection',()=>{const x=[0,1,2,3,4,5,6],y=x.map(v=>v*v);const q=R.filter(x,y,'savitzkyGolay',5);assert.equal(q[0],null);near(q[3],9);near(R.filter(x,[1,1,1,99,1,1,1],'median',3)[3],1);assert.throws(()=>R.filter([0,1,3],[1,2,3],'median',3));});
test('nonuniform derivatives and signed vs absolute integration',()=>{const x=[0,1,3,6],y=x.map(v=>v*v);near(R.derivative(x,y)[1],2);near(R.derivative(x,y)[2],6);near(R.integral([3,2,0],[3,2,0]).at(-1),-4.5);near(R.integral([3,2,0],[3,2,0],true).at(-1),4.5);});
test('scan segmentation shares turning point',()=>{const s=R.scanSegments([0,1,2,1,0]);assert.equal(s.length,2);assert.equal(s[0].endExclusive,3);assert.equal(s[1].start,2);assert.equal(s[1].direction,-1);});
test('matched reference subtraction rejects mismatched grids',()=>{assert.equal(R.aligned([1,2],[1,2],[5,6])[1],6);assert.throws(()=>R.aligned([1,2],[1,3],[5,6]));});
test('signed Tafel exact synthetic slope and intercept',async()=>{const a=await run('tafel');near(value(a,'Slope'),60);near(value(a,'Extrapolated j₀'),.001);assert.equal(a.plots.length,2);});
test('Cottrell regression recovers signed coefficient',async()=>{const a=await run('cottrell');near(value(a,'Slope'),-.001);near(value(a,'Intercept'),.00002);});
test('Levich and Koutecky-Levich recover known series',async()=>{near(value(await run('levich'),'Slope'),.0002);const a=await run('kl');near(value(a,'Slope'),5000,1e-6);near(value(a,'Intercept'),100,1e-6);});
test('scan-rate scaling recovers half-order slope',async()=>{near(value(await run('scanScaling'),'Slope'),.5);});
test('CV sampled extrema, signed charges and acquisition order',async()=>{const a=await run('cv',{blank:0});assert.equal(a.details.peaks.length,2);assert.equal(a.rows.length,101);assert.ok(value(a,'Cathodic signed charge')<0);assert.ok(value(a,'Anodic signed charge')>0);});
test('RRDE recovery and un-clipped flagged values',()=>{const a=R.rrde([-.002,-.001,-.00001], [.0001,.001,-.0001],.25,1,0,0,1e-6);near(a[0].n,4*.002/.0024);near(a[0].yield,200*.0004/.0024);assert.equal(a[1].valid,false);assert.ok(a[1].n<2);assert.equal(a[2].n,null);});
test('bounded complex RC fit recovers parameters',()=>{const f=Array.from({length:51},(_,i)=>10**(-1+5*i/50)),z=f.map(x=>R.impedance(x,[10,100,1e-4],'rc'));const q=R.eis(f,z.map(x=>x[0]),z.map(x=>x[1]),'rc',defs([8,80,.00015],[.1,1,1e-7],[200,1000,.001]));near(q.parameters[0],10,.01);near(q.parameters[1],100,.01);near(q.parameters[2],.0001,1e-7);assert.equal(q.rows.length,51);});
test('CPE and diffusion circuit limits',()=>{const r=R.impedance(10,[5,100,.001],'rc'),c=R.impedance(10,[5,100,.001,1],'cpe');near(r[0],c[0]);near(r[1],c[1]);const w=R.impedance(10,[5,100,.001,3],'rcw');assert.ok(w.every(Number.isFinite));assert.ok(w[1]<0);});
test('Gaussian peak FWHM, area and recovery',()=>{const x=Array.from({length:121},(_,i)=>1940+i),y=x.map(v=>R.peak(v,.05,1985,15,'gaussian'));near(R.peak(1992.5,.05,1985,15,'gaussian'),.025);near(R.peakArea(.05,15,'gaussian'),.05*15*Math.sqrt(Math.PI/(4*Math.LN2)));const a=R.peaks(x,y,'gaussian',defs([.04,1988,20],[0,1950,1],[.2,2040,100]));near(a.parameters[0],.05,1e-5);near(a.parameters[1],1985,.01);near(a.parameters[2],15,.01);});
test('Lorentzian and pseudo-Voigt half-height and area',()=>{near(R.peak(3,2,1,4,'lorentzian'),1);near(R.peak(3,2,1,4,'pseudoVoigt',.3),1);near(R.peakArea(2,4,'lorentzian'),4*Math.PI);});
test('aligned two-reference mixture, transmission and XRD',()=>{near(R.mixture([1,0,2],[0,2,1],[.3,1.4,1.3]).fractionA,.3);near(R.absorbance([10],true)[0],1);assert.throws(()=>R.absorbance([0],false));near(R.xrd(60,1.54,null,0).dAngstrom,1.54);assert.throws(()=>R.xrd(40,1.54,.1,.2));});
test('corrosion branch intersection',async()=>{const a=await run('corrosion');near(value(a,'Extrapolated E_corr'),-.2);near(value(a,'Extrapolated j_corr'),1e-6);});
test('project export replay validates hashes and schema',async()=>{const d=await dataset('tafel'),v=D.process(D.rawView(d),{type:'offset',channel:'c0',offset:.1}),s=R.projectText([{dataset:d,view:v}],'test','note'),q=await R.openProject(s);assert.equal(q.entries[0].dataset.id,d.id);near(q.entries[0].view.channels[0].values[0],v.channels[0].values[0]);const o=JSON.parse(s);o.datasets[0].source.rawText+=' ';await assert.rejects(R.openProject(JSON.stringify(o)));o.schemaVersion=99;await assert.rejects(R.openProject(JSON.stringify(o)));});

test('EC-Lab ASCII counted header with explicit decimal convention',()=>{const p=D.parse('EC-Lab ASCII FILE\nNb header lines : 4\nNote\nEwe/V\tI/mA\n0,1\t-2,0\n0,2\t-3,0\n',{format:'mpt',decimal:','});assert.equal(p.records[0].line,5);assert.equal(p.records.length,2);assert.equal(p.settings.format,'mpt');});
test('Gamry counted table selected by explicit index, header units and physical rows',()=>{const p=D.parse('EXPLAIN\nTAG\tTEST\nCURVE\tTABLE\t2\n\tPt\tVf\tIm\n\t#\tV\tA\n\t0\t0.1\t-0.01\n\t1\t0.2\t-0.02\nCURVE2\tTABLE\t2\n\tPt\tVf\tIm\n\t#\tV\tA\n\t0\t0.3\t-0.03\n\t1\t0.4\t-0.04\n',{format:'gamry',tableIndex:2});assert.equal(p.records[0].line,11);assert.equal(p.records.length,2);assert.equal(p.settings.tableIndex,2);});

test('known-uncertainty weighted regression: analytical covariance, no residual rescaling',()=>{
 const f=R.weightedLinear([0,1,2],[1,3,5],[1,1,1]);near(f.slope,2);near(f.intercept,1);near(f.slopeSE,Math.sqrt(.5));near(f.interceptSE,Math.sqrt(5/6));near(f.covariance,-.5);near(f.chi2,0);near(f.reducedChi2,0);assert.ok(f.slopeCI95[1]>2);
 const a=R.weightedLinear([0,1,2],[1,3,100],[.1,.1,100]);assert.ok(Math.abs(a.slope-2)<.01);assert.throws(()=>R.weightedLinear([0,1,2],[1,2,3],[1,0,1]));assert.throws(()=>R.weightedLinear([1,1,1],[1,2,3],[1,1,1]));
});
test('OLS mean confidence and prediction intervals use centered covariance and t multiplier',()=>{
 const f=R.linear([0,1,2,3],[1,3,4,8]),q=R.linearIntervals(f,[1.5])[0];near(q.mean,4);near(q.confidence[1]-q.mean,R.t95(2)*Math.sqrt(f.residualVariance/4));near(q.prediction[1]-q.mean,R.t95(2)*Math.sqrt(f.residualVariance*1.25));assert.ok(q.prediction[1]>q.confidence[1]);
 const w=R.weightedLinear([0,1,2],[1,3,5],[1,1,1]),b=R.linearIntervals(w,[1])[0];near(b.confidence[1]-3,1.959963984540054/Math.sqrt(3));assert.equal(b.prediction,null);
});
test('weighted workflow has explicit sigma confirmation, full data and mean limits',async()=>{
 const q=await run('weightedLinear');assert.ok(q.headers.includes('response_sigma'));assert.ok(q.headers.includes('mean_CI95_upper'));assert.ok(!q.headers.includes('prediction95_upper'));assert.ok(q.plots[0].series.some(s=>s.name==='Fit'&&!s.scatter));assert.ok(value(q,'Reduced χ²')>=0);
 await assert.rejects(run('weightedLinear',{confirmSigma:false}),/Confirm known independent/);
});
test('noise-free linear residuals use roundoff-aware symmetric display range without altering exported values',async()=>{
 const q=await run('tafel');assert.match(q.plots[1].caption,/numerical roundoff/);assert.equal(q.plots[1].yRange[0],-q.plots[1].yRange[1]);assert.ok(q.plots[1].yRange[1]>Math.max(...q.rows.map(r=>Math.abs(r[4]))));assert.ok(q.plots[0].series.some(s=>s.name==='Fit'&&!s.scatter));
});

test('research tick labels resolve narrow spectral shifts and reversed/log values without duplication',()=>{
 const labels=vm.runInContext('rdDistinctTicks',env);for(const v of [[2000,2000.025,2000.05,2000.075,2000.1],[.60009,.60007,.60005,.60003,.60001],[1e-10,1.00001e-10,1.00002e-10]]){const l=labels(v);assert.equal(new Set(l).size,v.length);for(let i=0;i<l.length;i++)assert.ok(Math.abs(Number(l[i])-v[i])<Math.abs(v[1]-v[0])/2);}assert.throws(()=>labels([1,1]),/distinct/);assert.throws(()=>labels([0,Infinity]),/finite/);
});
test('deterministic noisy complex RC benchmark, within 2% of known parameters',()=>{
 let seed=317;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296-.5);
 const f=Array.from({length:61},(_,i)=>10**(-1+5*i/60)),truth=[12,125,1.8e-4];
 // Independent closed-form RC impedance, not generated using the fit model.
 const z=f.map(v=>{const a=2*Math.PI*v*truth[1]*truth[2];return[truth[0]+truth[1]/(1+a*a),-truth[1]*a/(1+a*a)];}),re=z.map(q=>q[0]+rand()*.6),im=z.map(q=>q[1]+rand()*.6);
 const g=R.eis(f,re,im,'rc',defs([8,80,5e-5],[.01,.01,1e-8],[1000,10000,.1]).map(d=>({...d,log:true})));
 assert.ok(g.converged&&g.covariance&&!g.boundary);for(let i=0;i<truth.length;i++)assert.ok(Math.abs(g.parameters[i]/truth[i]-1)<.02);
});
test('deterministic noisy Gaussian benchmark and peak identifiability',()=>{
 let seed=317;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296-.5);
 const x=Array.from({length:201},(_,i)=>1930+.5*i),y=x.map(v=>.08*Math.exp(-4*Math.LN2*((v-1980)/14)**2)+rand()*.0006);
 const g=R.peaks(x,y,'gaussian',defs([.05,1976,20],[0,1950,1],[.2,2000,50]));assert.ok(g.converged&&g.covariance);near(g.parameters[0],.08,.001);near(g.parameters[1],1980,.1);near(g.parameters[2],14,.15);
});

test('project roundtrip retains active dataset and secondary selections without trusting results',async()=>{const a=await dataset('tafel'),b=await dataset('eis'),workspace={activeDatasetId:b.id,secondary:{fields:{'stats-row':'2','map-label':'Potential (V)'},statsIds:[a.id],mapRows:[{id:b.id,include:true,x:'c0',y:'c1',coordinate:'0.42'}]}},text=R.projectText([{dataset:a,view:D.rawView(a)},{dataset:b,view:D.rawView(b)}],'roundtrip','notes',{}, {},workspace),q=await R.openProject(text);assert.equal(q.workspace.activeDatasetId,b.id);assert.equal(q.workspace.secondary.mapRows[0].coordinate,'0.42');const invalid=JSON.parse(text);invalid.workspace.activeDatasetId='absent';await assert.rejects(R.openProject(JSON.stringify(invalid)),/active dataset/);});

test('common potential alignment preserves original bracket and refuses gaps or scan reversals',()=>{let q=R.commonPotential([.6,.5,.4],[-.001,-.003,-.005],[11,12,13],.45,.11);near(q.value,-.004);assert.equal(q.method,'linear');assert.equal(q.lines.join(','),'12,13');assert.equal(R.commonPotential([.4,.5],[-1,-2],[4,5],.5,.1).method,'exact');assert.throws(()=>R.commonPotential([.4,.5],[-1,-2],[4,7],.45,.2));assert.throws(()=>R.commonPotential([.4,.5,.4],[-1,-2,-3],[4,5,6],.45,.2));assert.throws(()=>R.commonPotential([.4,.5],[-1,-2],[4,5],.6,.2));});
test('fixed RC consistency diagnostic on independently evaluated ideal RC, with a sign-corrupted contrast',()=>{const f=Array.from({length:41},(_,i)=>10**(-1+4*i/40)),tau=1/(2*Math.PI*10),z=f.map(v=>{const w=2*Math.PI*v*tau;return [12+80/(1+w*w),-80*w/(1+w*w)];}),re=z.map(v=>v[0]),im=z.map(v=>v[1]),a=R.kkConsistency(f,re,im,5),bad=R.kkConsistency(f,re,im.map(v=>-v),5);assert.ok(a.rmse<1e-8,a.rmse);assert.ok(bad.rmse>.01,bad.rmse);assert.throws(()=>R.kkConsistency(f,re,im,50));});
test('XPS two-component sensitivity correction: independent ratio and invalid values',()=>{near(R.xpsFraction(600,200,3,2),2/3);near(R.xpsFraction(0,200,3,2),0);assert.throws(()=>R.xpsFraction(0,0,1,1));assert.throws(()=>R.xpsFraction(10,20,0,1));});
