
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const e=vm.createContext({crypto:globalThis.crypto,TextEncoder,TextDecoder});
for(const p of ['science','ir-tafel','research-data','research-analysis','research-methods'])vm.runInContext(readFileSync(new URL('../src/'+p+'.js',import.meta.url),'utf8'),e);
const s=vm.runInContext('({rrde,rrInputs,ir,ref,impedance,beer,irTafel,atlasResearch,atlasData,rdAnalysis})',e),R=s.atlasResearch,D=s.atlasData;
const close=(actual,expected,tol=1e-10)=>assert.ok(Math.abs(actual-expected)<=tol,actual+' != '+expected);
test('RRDE independent charge balance: pure 4e, pure 2e, half molecular selectivity, blanks and recovery',()=>{
 for(const [d,r,n,y] of [[-1,0,4,0],[-1,.25,2,100],[-3,.25,3,50]]){const q=s.rrde(d,r,.25);close(q.n,n);close(q.yield,y);close(q.n+q.yield/50,4);}
 const corrected=R.rrde([-.0031],[.00022],.25,.8,-.0001,.00002,1e-8)[0];close(corrected.n,3);close(corrected.yield,50);
 assert.equal(R.rrde([0],[.00025],.25,1,0,0,1e-8)[0].valid,false);
 assert.equal(R.rrde([-.001],[.0005],.25,1,0,0,1e-8)[0].valid,false);
});
test('RHE conversion at pH 7 and 298.15 K, independent numerical value; signed residual iR',()=>{
 close(s.ref(.2,.197,7,298.15),.8111154478000506);close(s.ref(.2,.197,0,298.15),.397);
 close(s.ir(.4,-5,20,0),.5);close(s.ir(.4,5,20,0),.3);close(s.ir(.4,-5,20,50),.45);close(s.ir(.4,-5,20,100),.4);
 close(s.irTafel.correct(.4,-.005,20,50,100),.45);
});
test('Signed cathodic Tafel fitting on hand-constructed decade points and local residual resistance bias',async()=>{
 const dataset=await D.importText({text:'E,j\n0.38,-0.0001\n0.32,-0.001\n0.26,-0.01',filename:'analytic-cathodic.csv',origin:'synthetic',mapping:[{column:0,role:'potential',unit:'V'},{column:1,role:'currentDensity',unit:'A/cm²',normalizationBasis:'geometric'}]});
 const result=s.rdAnalysis(D.rawView(dataset),'tafel',{start:0,endExclusive:3,channels:{x:'c0',y:'c1'},settings:{eq:.5,branch:'cathodic',confirm:true}});
 close(result.summary.find(m=>m.name==='Slope').value,-60,1e-8);close(result.summary.find(m=>m.name==='Extrapolated j₀').value,.001,1e-8);
 const v=s.irTafel.at({...s.irTafel.defaults,b:60,A:1,ru:20,f:0},1);
 close(v.local,106.05170185988092,1e-8);
});
test('RC apex and independently evaluated complex data, fitted without using the Atlas generator',()=>{
 const apex=15.915494309189533,z=s.impedance(apex,10,100,100,'Rs + (R ∥ C)');close(z[0],60);close(z[1],-50);
 const f=[.1,.3,1,3,10,30,100,300,1000,3000],ref=f.map(v=>{const x=v/15.915494309189533;return [10+100/(1+x*x),-100*x/(1+x*x)]});
 const d=[{name:'Rs',initial:8,lo:1,hi:50,log:false},{name:'Rct',initial:90,lo:10,hi:500,log:false},{name:'Cdl',initial:.00012,lo:.00001,hi:.001,log:true}];
 const q=R.eis(f,ref.map(v=>v[0]),ref.map(v=>v[1]),'rc',d);
 close(q.parameters[0],10,.02);close(q.parameters[1],100,.02);close(q.parameters[2],.0001,2e-8);
});
test('Optical reference and calibration: percent transmission, independent linear calibration, RSF-normalized fraction',()=>{
 const a=R.absorbance([100,50,10,1],true);[0,.3010299956639812,1,2].forEach((v,i)=>close(a[i],v));
 const f=R.linear([0,1,2,3],[.1,.3,.5,.7]);close(f.slope,.2);close(f.intercept,.1);
 close(R.xpsFraction(600,200,3,2),2/3);
});

test('Published teaching example based on XPS survey measurements, Harvey Figure 4: Si/Al rounded to 1.4',()=>{
 // Published peak-height/RSF pair, not integrated areas or a raw vendor export.
 const fraction=R.xpsFraction(30,20,.817,.737);
 close(fraction,0.5750468136288692,1e-3);
 close(fraction/(1-fraction),1.4,.06);
});
