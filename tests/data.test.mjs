import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";import vm from "node:vm";const c=vm.createContext({});for(const file of ["science","data"])vm.runInContext(readFileSync("src/"+file+".js","utf8"),c);const s=vm.runInContext("({parseTrace,integrateTrace,correctTrace,fitTrace,gcsCap,klCurrent,cpeImpedance,warburgImpedance,xpsBinding,braggSpacing,sauerbrey})",c);const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+" != "+b);
test("Strict import and signed charge",()=>{const r=s.parseTrace("time,I\n0,0\n1,1\n2,2",true);near(s.integrateTrace(r,.001,0).at(-1)[3],.002);near(s.integrateTrace(r,.001,1).at(-1)[3],0);assert.throws(()=>s.parseTrace("0,1\n1,=1",false));assert.throws(()=>s.integrateTrace([[1,0],[0,2]],1,0));});
test("Correction uses measured signed current and prior compensation",()=>{const r=s.correctTrace([[.5,-10]],.001,-1,2,20,50)[0];near(r[2],.6);near(r[3],-4.5);});
test("Fit interval and residual",()=>{const r=s.fitTrace([[0,1],[1,3],[2,5],[3,7],[4,100]],0,3);near(r.slope,2);near(r.intercept,1);near(r.r2,1);assert.throws(()=>s.fitTrace([[1,1],[1,2],[1,3]],0,2));});
test("New quantitative models",()=>{assert.ok(s.gcsCap(10,298.15,0,20)<20);near(s.klCurrent(10,5),10/3);const z=s.cpeImpedance(1/(2*Math.PI*100*.001),10,100,.001,1);near(z[0],60);near(z[1],-50);const w=s.warburgImpedance(1/(2*Math.PI),10,20);near(w[0],30);near(w[1],-20);near(s.xpsBinding(1486.6,1200,4.5),282.1);near(s.braggSpacing(2,60,1),2);near(s.sauerbrey(-300,3,17.7),1770);});

test("Regression rejects identical decimal x values and preserves constant y semantics",()=>{
 assert.throws(()=>s.fitTrace([[.1,1],[.1,2],[.1,3]],-Infinity,Infinity),/must vary/);
 const a=s.fitTrace([[0,.1],[1,.1],[2,.1]],-Infinity,Infinity);
 assert.equal(a.slope,0);assert.equal(a.r2,null);assert.ok(a.rows.every(r=>r[3]===0));
});
test("Centered OLS recovers known large-offset slope and independently derived residuals",()=>{
 const b=1e12,a=s.fitTrace([[b,10],[b+1,13],[b+2,14],[b+3,17]],-Infinity,Infinity);
 // y = 10.2 + 2.2*(x-b); residuals = [-.2,.6,-.6,.2]; Sxx=5, SSE=.8.
 near(a.slope,2.2);near(a.sxx,5);near(a.sse,.8);near(a.r2,1-.8/25);
 for(let i=0;i<4;i++)near(a.rows[i][3],[-.2,.6,-.6,.2][i]);
});
