import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import vm from 'node:vm';
const env=vm.createContext({});
vm.runInContext(read('src/ir-tafel.js','utf8'),env);
const m=vm.runInContext('irTafel',env);
const p=(over={})=>m.validate({...m.defaults,...over});
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol, a+' != '+b+' (tol '+tol+')');
test('zero resistance: intrinsic, partial and uncorrected coincide for any f',()=>{
 for(const f of [0,50,85,90,95,99,100]){const q=p({ru:0,f});for(const j of [.01,.1,1,3,10]){const s=m.at(q,j);assert.equal(s.ideal,s.apparent);assert.equal(s.ideal,s.uncompensated);assert.equal(s.local,q.b);assert.equal(s.remaining,0);}near(m.fit(q).slope,q.b);}
});
test('full correction: analytic and fitted slope equal intrinsic, free intercept',()=>{
 const q=p({f:100});for(const j of [.01,.1,1,3,10])near(m.at(q,j).local,q.b);
 const g=m.fit(q);near(g.slope,q.b);near(g.intercept,105);near(g.r2,1);near(g.error,0);assert.equal(g.n,241);
});
test('zero compensation, no drop removed',()=>{const q=p({f:0}),s=m.at(q,1);near(m.residual(q.ru,q.f),q.ru);near(s.remaining,s.drop);near(s.compensated,0);near(s.apparent,s.uncompensated);});
test('six mm disk numerical benchmark from supplied task',()=>{
 const A=m.area('circle',6),q=p({A});near(A,.2827433388230814);near(m.residual(q.ru,q.f),8);
 for(const [j,drop,err,local] of [[.1,.226,.521,35.521],[.5,1.131,2.604,37.604],[1,2.262,5.208,40.208],[2,4.524,10.417,45.417],[3,6.786,15.625,50.625]]){const s=m.at(q,j);near(s.remaining,drop,.001);near(s.error,err,.001);near(s.local,local,.001);}
});
test('finite-fit slope differs from endpoint derivative, bounded by local extrema',()=>{
 const q=p(),g=m.fit(q),a=m.at(q,q.lo),z=m.at(q,q.hi);
 assert.ok(g.slope>a.local&&g.slope<z.local);near(g.error,m.fitFactor(q)*q.A*g.residual,1e-10);
 assert.ok(g.r2>.99);near(g.maxDrop,z.remaining);
});
test('higher current interval steepens fit and increasing area increases error',()=>{
 assert.ok(m.fit(p({lo:1,hi:3})).slope>m.fit(p({lo:.1,hi:.3})).slope);
 const a=m.at(p({A:.1}),2),b=m.at(p({A:.2}),2);near(b.remaining,2*a.remaining);near(b.error,2*a.error);
});
test('exchange current changes only intercept, not slope',()=>{
 const q=p(),r=p({j0:1e-5}),a=m.fit(q),b=m.fit(r);near(a.slope,b.slope);near(b.intercept-a.intercept,70);near(m.at(r,1).ideal-m.at(q,1).ideal,70);
});
test('signed correction of previously compensated synthetic data recovers slope for both signs',()=>{
 const q=p(),js=m.logGrid(q.lo,q.hi),x=js.map(Math.log10);
 for(const sign of [-1,1]){const corrected=js.map(j=>{const s=m.at(q,j),E=sign*s.apparent,I=sign*s.I;return sign*m.correct(E,I,q.ru,q.f,100);});near(m.regression(x,corrected).slope,q.b);near(m.regression(x,corrected).r2,1);}
 assert.throws(()=>m.correct(100,1,80,90,80),/Target/);
});
test('heatmap fitted and local configurations equal their corresponding equations',()=>{
 const q=p(),j=2,g=m.fit(q),a=m.at(q,j);near(m.heatError(q,'fr',q.f,q.ru),g.error);near(m.heatError(q,'ar',q.A,q.ru),g.error);near(m.heatError(q,'fj',q.f,j),a.error);near(m.heatError(q,'jr',j,q.ru),a.error);
});
test('tolerance: exact threshold, zero resistance and zero allowed error',()=>{
 const q=p(),j=q.hi,limit=2,t=m.tolerance(q,j,limit);near(Math.LN10*j*q.A*t.rmax,limit);near(m.at(q,j,t.fmin).error,limit);near(m.at(q,t.jmax).error,limit);
 assert.equal(m.tolerance(p({ru:0}),j,0).fmin,0);assert.equal(m.tolerance(p({ru:0}),j,0).jmax,null);assert.equal(m.tolerance(p({f:100}),j,2).jmax,null);assert.equal(m.tolerance(q,j,0).jmax,0);near(m.tolerance(q,j,1e6).fmin,0);
});
test('geometry and regression reject invalid inputs',()=>{
 near(m.area('rectangle',6,5),.3);near(m.area('direct',.25),.25);assert.throws(()=>m.area('circle',0));assert.throws(()=>m.area('rectangle',5,0));assert.throws(()=>m.regression([1,1],[3,4]));assert.throws(()=>m.regression([1,2],[null,4]));assert.throws(()=>m.logGrid(0,1));assert.throws(()=>m.at(p(),0));
 for(const over of [{lo:0},{hi:.1},{jmin:1},{jmax:2},{A:0},{f:101},{ru:-1},{b:NaN},{j0:0},{lo:1,hi:1.00000001}])assert.throws(()=>p(over));
});
test('extreme permitted inputs and all illustrative presets remain finite',()=>{
 for(const q of [p({b:200,ru:1000,f:0,A:10,j0:1e-9,jmin:1e-9,jmax:1000,lo:1e-9,hi:1000}),p({b:10,ru:1000,f:99,A:.001,j0:1,jmin:1e-9,jmax:1e-7,lo:1e-9,hi:1e-7}),...m.presets.map(x=>m.validate(x.p))]){
  const g=m.fit(q);for(const v of Object.values(g))assert.ok(Number.isFinite(v));for(const j of [q.jmin,q.lo,q.hi,q.jmax])for(const v of Object.values(m.at(q,j)))assert.ok(Number.isFinite(v));assert.ok(g.r2>=0&&g.r2<=1);
 }
});
test('30 mV/dec preset substantially increases apparent slope without changing b',()=>{
 const q=m.presets.find(x=>x.id==='transition').p;assert.equal(q.b,30);assert.ok(m.fit(q).slope>45);
});
test('specialist route, native MathML and crosslinks render in shared Atlas',()=>{
 const e=vm.createContext({});for(const file of ['science','models','content','field','curriculum','illustrations','data','research','research-data','research-analysis','research-methods','research-workspace','research-tasks','ir-tafel','ir-tafel-ui','home','library','advanced','render'])vm.runInContext(read('src/'+file+'.js','utf8'),e);
 const h=vm.runInContext('page("explore/ir-tafel",r=>"/"+r+"/")',e);assert.match(h,/Influence of iR Compensation on Tafel Analysis/);assert.match(h,/id="it-main"/);assert.match(h,/<math display="block"/);assert.ok(!h.includes('>undefined<'));assert.match(vm.runInContext('page("learn/tafel-method",r=>"/"+r+"/")',e),/explore\/ir-tafel/);assert.match(vm.runInContext('page("explore",r=>"#\/"+r)',e),/#\/explore\/ir-tafel/);
});
