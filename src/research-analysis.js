/* ElectroChem Atlas — integrated research numerical analysis, local projects and signal processing. Independent scientific review pending. */
const atlasResearch = (function researchEngine(){
'use strict';
const fail=s=>{throw Error(s);},finite=(x,name='Value')=>{if(typeof x!=='number'||!Number.isFinite(x))fail(name+' must be finite.');return x;},positive=(x,name)=>{finite(x,name);if(x<=0)fail(name+' must be positive.');return x;};
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const check=a=>{if(!Array.isArray(a)||a.some(x=>typeof x!=='number'||!Number.isFinite(x)))fail('Select complete finite numeric observations.');return a;};
const F=96485.33212;
function solve(A,b){
 const n=b.length,M=A.map((row,i)=>[...row,b[i]]),scale=M.map(r=>Math.max(...r.slice(0,n).map(Math.abs)));
 for(let j=0;j<n;j++){let k=j;for(let i=j+1;i<n;i++)if(Math.abs(M[i][j])/(scale[i]||1)>Math.abs(M[k][j])/(scale[k]||1))k=i;[M[j],M[k]]=[M[k],M[j]];[scale[j],scale[k]]=[scale[k],scale[j]];if(!(Math.abs(M[j][j])>1e-12*scale[j]))fail('Singular or ill-conditioned numerical system.');const q=M[j][j];for(let l=j;l<=n;l++)M[j][l]/=q;for(let i=0;i<n;i++)if(i!==j){const q=M[i][j];for(let l=j;l<=n;l++)M[i][l]-=q*M[j][l];}}
 return M.map(r=>finite(r[n],'Linear solve'));
}
function inverse(A){return A.map((_,j)=>solve(A,A.map((__,i)=>i===j?1:0))).map((_,i,a)=>a.map(r=>r[i]));}
function condition(A,B){const norm=M=>Math.max(...M.map(r=>r.reduce((s,v)=>s+Math.abs(v),0)));return norm(A)*norm(B);}
function t95(df){
 if(!Number.isInteger(df)||df<1)fail('Positive residual degrees of freedom required.');
 // Tabulated two-sided 95% Student t quantiles, then asymptotic expansion.
 const exact=[12.7062047364,4.30265272975,3.18244630528,2.7764451052,2.57058183564,2.44691184879,2.36462425159,2.3060041352,2.26215716274,2.22813885196,2.20098516008,2.17881282966,2.16036865646,2.14478668792,2.13144954556,2.11990529922,2.10981557783,2.10092204024,2.09302405441,2.08596344727,2.07961384473,2.0738730679,2.06865761042,2.06389856163,2.05953855275,2.05552943864,2.05183051648,2.0484071418,2.04522964213,2.0422724563];
 if(df<=30)return exact[df-1];const z=1.959963984540054;return z+(z**3+z)/(4*df)+(5*z**5+16*z**3+3*z)/(96*df**2)+(3*z**7+19*z**5+17*z**3-15*z)/(384*df**3);
}
function stats(values){
 check(values);const n=values.length;if(!n)fail('No independent observations.');const m=mean(values);if(n===1)return {n,mean:m,sd:null,sem:null,ci95:null};const sd=Math.sqrt(values.reduce((s,x)=>s+(x-m)**2,0)/(n-1)),sem=sd/Math.sqrt(n),d=t95(n-1)*sem;
 return {n,mean:finite(m),sd:finite(sd),sem:finite(sem),ci95:[finite(m-d),finite(m+d)]};
}
function linear(x,y,{origin=false}={}){
 check(x);check(y);const n=x.length,k=origin?1:2;if(n!==y.length||n<=k)fail('Insufficient independent numeric pairs for regression.');const mx=origin?0:mean(x),my=origin?0:mean(y),dx=x.map(v=>v-mx),dy=y.map(v=>v-my),sxx=dx.reduce((s,v)=>s+v*v,0);
 if(!(sxx>0&&Number.isFinite(sxx))||(!origin&&Math.sqrt(sxx/n)<=32*Number.EPSILON*Math.max(...x.map(Math.abs))))fail('Predictor has insufficient numerical variation.');
 const slope=dx.reduce((s,v,i)=>s+v*dy[i],0)/sxx,intercept=origin?0:my-slope*mx,pred=x.map(v=>origin?slope*v:my+slope*(v-mx)),residual=y.map((v,i)=>v-pred[i]),sse=residual.reduce((s,v)=>s+v*v,0),ym=mean(y),sst=y.reduce((s,v)=>s+(v-ym)**2,0),variance=sse/(n-k);
 const slopeSE=Math.sqrt(variance/sxx),interceptSE=origin?null:Math.sqrt(variance*(1/n+mx*mx/sxx)),cov=origin?null:-mx*variance/sxx,t=t95(n-k);
 [slope,intercept,sse,variance,slopeSE].forEach(v=>finite(v,'Regression result'));
 return {n,df:n-k,slope,intercept,slopeSE,interceptSE,covariance:cov,slopeCI95:[slope-t*slopeSE,slope+t*slopeSE],interceptCI95:origin?null:[intercept-t*interceptSE,intercept+t*interceptSE],r2:sst>0?1-sse/sst:null,rmse:Math.sqrt(sse/n),prediction:pred,residual,origin,centerX:mx,centerY:my,centerVariance:origin?0:variance/n,slopeVariance:variance/sxx,residualVariance:variance,intervalMultiplier:t,weightMode:'OLS'};
}
function weightedLinear(x,y,sigma,{origin=false}={}){
 check(x);check(y);check(sigma);const n=x.length,k=origin?1:2;if(n!==y.length||n!==sigma.length||n<=k||sigma.some(v=>v<=0))fail('Weighted regression requires matched finite pairs and strictly positive standard uncertainties.');
 const scale=Math.min(...sigma),w=sigma.map(s=>(scale/s)**2),W=w.reduce((s,v)=>s+v,0);if(w.some(v=>v<1e-24))fail('Uncertainty range is too large for this implementation.');
 const mx=origin?0:x.reduce((s,v,i)=>s+w[i]*v,0)/W,my=origin?0:y.reduce((s,v,i)=>s+w[i]*v,0)/W,dx=x.map(v=>v-mx),dy=y.map(v=>v-my),sxx=dx.reduce((s,v,i)=>s+w[i]*v*v,0);
 if(!(sxx>0&&Number.isFinite(sxx))||(!origin&&Math.sqrt(sxx/W)<=32*Number.EPSILON*Math.max(...x.map(Math.abs))))fail('Predictor has insufficient weighted numerical variation.');
 const slope=dx.reduce((s,v,i)=>s+w[i]*v*dy[i],0)/sxx,intercept=origin?0:my-slope*mx,prediction=x.map(v=>my+slope*(v-mx)),residual=y.map((v,i)=>v-prediction[i]),chi2=residual.reduce((s,v,i)=>s+(v/sigma[i])**2,0),rmse=Math.sqrt(residual.reduce((s,v)=>s+v*v,0)/n);
 const varianceScale=scale*scale;if(!(varianceScale>0&&Number.isFinite(varianceScale)))fail('Standard uncertainty scale is outside supported numerical range.');
 const slopeVariance=varianceScale/sxx,centerVariance=origin?0:varianceScale/W,slopeSE=Math.sqrt(slopeVariance),interceptSE=origin?null:Math.sqrt(centerVariance+mx*mx*slopeVariance),covariance=origin?null:-mx*slopeVariance,z=1.959963984540054;
 const ym=y.reduce((s,v,i)=>s+w[i]*v,0)/W,sst=y.reduce((s,v,i)=>s+w[i]*(v-ym)**2,0),sse=residual.reduce((s,v,i)=>s+w[i]*v*v,0);
 [slope,intercept,chi2,rmse,slopeVariance,centerVariance,slopeSE,...(origin?[]:[interceptSE,covariance])].forEach(v=>finite(v,'Weighted regression result'));
 return {n,df:n-k,slope,intercept,slopeSE,interceptSE,covariance,slopeCI95:[finite(slope-z*slopeSE),finite(slope+z*slopeSE)],interceptCI95:origin?null:[finite(intercept-z*interceptSE),finite(intercept+z*interceptSE)],r2:sst>0?1-sse/sst:null,rmse,prediction,residual,origin,centerX:mx,centerY:my,centerVariance,slopeVariance,residualVariance:null,intervalMultiplier:z,weightMode:'known absolute sigma',chi2,reducedChi2:chi2/(n-k)};
}
function linearIntervals(f,x){
 check(x);return x.map(v=>{const y=f.centerY+f.slope*(v-f.centerX),variance=f.centerVariance+(v-f.centerX)**2*f.slopeVariance,half=f.intervalMultiplier*Math.sqrt(variance),predHalf=f.residualVariance===null?null:f.intervalMultiplier*Math.sqrt(variance+f.residualVariance);return {x:v,mean:finite(y),confidence:[finite(y-half),finite(y+half)],prediction:predHalf===null?null:[finite(y-predHalf),finite(y+predHalf)]};});
}
function ratio(a,b,sa,sb,cov=0,floor=0){
 [a,b,sa,sb,cov,floor].forEach(v=>finite(v));if(sa<0||sb<0||floor<0||Math.abs(cov)>sa*sb+1e-15*Math.max(sa*sb,Number.MIN_VALUE)||Math.abs(b)<=floor)fail('Invalid covariance, standard uncertainties or near-zero denominator.');
 const dA=1/b,dB=-a/(b*b),v=(dA*sa)**2+(dB*sb)**2+2*dA*dB*cov;
 if(v< -1e-12*((dA*sa)**2+(dB*sb)**2))fail('Negative propagated variance.');
 return {value:finite(a/b),standardUncertainty:finite(Math.sqrt(Math.max(0,v)))};
}
function monotonic(x){check(x);if(x.length<2)fail('At least two samples required.');const d=Math.sign(x[1]-x[0]);if(!d||x.some((v,i)=>i&&Math.sign(v-x[i-1])!==d))fail('Select a strictly monotonic interval; duplicate or reversed axes are not silently sorted.');return d;}
function integral(x,y,absoluteDx=false){if(x.length!==y.length)fail('Channel lengths differ.');monotonic(x);check(y);let q=0;return y.map((v,i)=>{if(i){const dx=x[i]-x[i-1];q=finite(q+(absoluteDx?Math.abs(dx):dx)*(v+y[i-1])/2,'Integral');}return q;});}
function aligned(x,x2,y2,tolerance=1e-9){
 if(x.length!==x2.length||x.length!==y2.length)fail('Reference grid length differs. No automatic interpolation.');check(x);check(x2);check(y2);if(x.some((v,i)=>Math.abs(v-x2[i])>tolerance*Math.max(1,Math.abs(v),Math.abs(x2[i]))))fail('Reference grids are not aligned within the stated relative tolerance.');return y2.slice();
}
function polynomial(x,y,indices,degree){
 check(x);check(y);if(x.length!==y.length||!Number.isInteger(degree)||degree<1||degree>3||indices.length<degree+1)fail('Polynomial baseline needs enough complete anchor observations (degree 1–3).');
 const ax=indices.map(i=>x[i]),ay=indices.map(i=>y[i]);check(ax);check(ay);const center=mean(ax),scale=Math.max(...ax.map(v=>Math.abs(v-center)));positive(scale,'Anchor span');const k=degree+1,M=Array.from({length:k},()=>Array(k).fill(0)),B=Array(k).fill(0);
 for(let i=0;i<ax.length;i++){const z=(ax[i]-center)/scale,ps=Array.from({length:2*k-1},(_,j)=>z**j);for(let j=0;j<k;j++){B[j]+=ay[i]*ps[j];for(let l=0;l<k;l++)M[j][l]+=ps[j+l];}}
 const c=solve(M,B),pred=x.map(v=>finite(c.reduce((s,a,j)=>s+a*((v-center)/scale)**j,0),'Baseline prediction'));return {center,scale,coefficients:c,prediction:pred};
}
function filter(x,y,method,w,rel=1e-6){
 if(x.length!==y.length)fail('Channel lengths differ.');const sign=monotonic(x);check(y);if(!Number.isInteger(w)||w<3||w>101||w%2!==1||w>y.length||!Number.isFinite(rel)||rel<0||rel>.01)fail('Choose odd window 3–101, no longer than trace, and spacing tolerance 0–0.01.');
 const dt=x[1]-x[0];if(x.some((v,i)=>i&&Math.abs((v-x[i-1])-dt)>rel*Math.abs(dt)))fail('Filter requires uniform spacing; explicitly resample externally or choose a uniform interval.');
 const h=(w-1)/2;let weights=null;if(method==='savitzkyGolay'){const s2=Array.from({length:w},(_,i)=>(i-h)**2).reduce((a,b)=>a+b,0),s4=Array.from({length:w},(_,i)=>(i-h)**4).reduce((a,b)=>a+b,0),den=w*s4-s2*s2;weights=Array.from({length:w},(_,i)=>(s4-s2*(i-h)**2)/den);}
 if(!['median','savitzkyGolay'].includes(method))fail('Unknown filter.');
 return y.map((v,i)=>{if(i<h||i>=y.length-h)return null;const a=y.slice(i-h,i+h+1);return finite(method==='median'?a.sort((a,b)=>a-b)[h]:a.reduce((s,v,k)=>s+v*weights[k],0),'Filter result');});
}
function derivative(x,y){if(x.length!==y.length)fail('Channel lengths differ.');monotonic(x);check(y);if(x.length<3)fail('Derivative needs three points.');return y.map((v,i)=>{if(i===0||i===y.length-1)return null;const a=x[i]-x[i-1],b=x[i+1]-x[i];return finite((b*(v-y[i-1])/a+a*(y[i+1]-v)/b)/(a+b),'Derivative');});}
function scanSegments(x){
 check(x);if(x.length<2)fail('At least two potential samples required.');let out=[],start=0,sign=0;for(let i=1;i<x.length;i++){const d=Math.sign(x[i]-x[i-1]);if(!d)continue;if(sign&&sign!==d){out.push({start,endExclusive:i,direction:sign});start=i-1;}sign=d;}if(sign)out.push({start,endExclusive:x.length,direction:sign});return out;
}
function extraProcess(view,op,c){
 const channel=id=>{const a=view.channels.find(a=>a.id===id);if(!a)fail('Unknown reference channel.');return a;},x=()=>channel(op.xChannel),v=c.values;
 let values,role=c.role,unit=c.unit,basis=c.normalizationBasis;
 if(op.type==='polyBaseline'){const a=x(),n=v.length;for(const k of ['firstStart','firstEnd','lastStart','lastEnd'])if(!Number.isInteger(op[k]))fail('Anchor bounds must be integer acquisition indices.');if(!(op.firstStart>=0&&op.firstStart<op.firstEnd&&op.firstEnd<=op.lastStart&&op.lastStart<op.lastEnd&&op.lastEnd<=n))fail('Choose two nonoverlapping anchor intervals.');const ix=[...Array.from({length:op.firstEnd-op.firstStart},(_,i)=>op.firstStart+i),...Array.from({length:op.lastEnd-op.lastStart},(_,i)=>op.lastStart+i)];const fit=polynomial(a.values,v,ix,op.degree);values=v.map((y,i)=>finite(y-fit.prediction[i]));}
 else if(op.type==='referenceSubtract'){const ref=channel(op.referenceChannel);if(ref.id===c.id||ref.role!==c.role||ref.unit!==c.unit||ref.normalizationBasis!==c.normalizationBasis)fail('Reference must be a distinct, same-role/unit/basis channel on this explicitly row-aligned dataset.');const scale=finite(op.scale,'Reference multiplier');values=v.map((y,i)=>y===null||ref.values[i]===null?null:finite(y-scale*ref.values[i]));}
 else if(op.type==='normalizeMass'){if(c.role!=='current'||c.unit!=='A')fail('Mass normalization requires total current in A.');const mass=positive(op.massG,'Catalyst mass (g)');values=v.map(y=>y===null?null:finite(y/mass));role='massActivity';unit='A/g';basis=undefined;}
 else if(op.type==='normalizeReference'){const ref=positive(op.referenceValue,'Reference magnitude in current channel unit');values=v.map(y=>y===null?null:finite(y/ref));role='normalized';unit='1';basis=undefined;}
 else if(op.type==='normalizePeak'){const start=op.start,end=op.endExclusive;if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end>v.length||end<=start)fail('Choose a valid peak normalization interval.');const selected=v.slice(start,end);check(selected);const ref=positive(Math.max(...selected.map(Math.abs)),'Absolute peak magnitude');values=v.map(y=>y===null?null:finite(y/ref));role='normalized';unit='1';basis=undefined;}
 else if(['median','savitzkyGolay'].includes(op.type)){values=filter(x().values,v,op.type,op.window,op.relativeSpacingTolerance);}
 else if(op.type==='differentiate'||op.type==='integrateSignal'){const a=x();values=op.type==='differentiate'?derivative(a.values,v):integral(a.values,v);role=op.type==='differentiate'?'derivative':'integral';unit=op.type==='differentiate'?`${c.unit}/${a.unit}`:`${c.unit}·${a.unit}`;basis=undefined;}
 else fail('Unsupported processing operation.');
 return {values,role,unit,normalizationBasis:basis};
}
function boundedFit(observed,model,defs,opts={}){
 check(observed);const n=observed.length,k=defs.length;if(k<1||k>15||n<=k||n>6000)fail('Bounded fitting requires > parameters and at most 6000 scalar observations; explicitly select an interval.');
 for(const d of defs){if(![d.lo,d.hi,d.initial].every(Number.isFinite)||d.hi<=d.lo||d.initial<d.lo||d.initial>d.hi||(d.log&&d.lo<=0))fail('Invalid initial guess or bounds for '+d.name);}
 const lo=defs.map(d=>d.log?Math.log(d.lo):d.lo),hi=defs.map(d=>d.log?Math.log(d.hi):d.hi),unpack=t=>t.map((v,i)=>defs[i].log?Math.exp(lo[i]+v*(hi[i]-lo[i])):lo[i]+v*(hi[i]-lo[i])),pack=defs.map((d,i)=>((d.log?Math.log(d.initial):d.initial)-lo[i])/(hi[i]-lo[i])),clip=x=>Math.max(0,Math.min(1,x));
 const scale=Math.max(...observed.map(Math.abs),1e-100),weights=opts.weights||observed.map(()=>1/scale);check(weights);if(weights.length!==n||weights.some(v=>v<=0))fail('Invalid residual weights.');
 function evaluate(t){const params=unpack(t),pred=model(params);if(pred.length!==n||pred.some(v=>!Number.isFinite(v)))fail('Model returned invalid predictions.');const r=observed.map((v,i)=>(v-pred[i])*weights[i]);return {params,pred,r,sse:r.reduce((s,v)=>s+v*v,0)};}
 function jacobian(t,e){
 const J=[];for(let j=0;j<k;j++){const a=t.slice(),b=t.slice();a[j]=clip(a[j]-1e-5);b[j]=clip(b[j]+1e-5);const l=evaluate(a),u=evaluate(b),h=b[j]-a[j];J.push(l.r.map((v,i)=>(u.r[i]-v)/h));}
 const H=J.map(a=>J.map(b=>a.reduce((s,v,i)=>s+v*b[i],0))),g=J.map(a=>a.reduce((s,v,i)=>s+v*e.r[i],0));return {H,g,J};
 }
 const starts=opts.multistart===false?[pack]:[pack,pack.map((v,i)=>clip(v+(i%2?.13:-.13))),pack.map((v,i)=>clip(v+(i%2?-.13:.13)))];let best=null,summary=[];
 for(let t of starts){let e=evaluate(t),lambda=1e-3,converged=e.sse<1e-24,iter=0;for(;!converged&&iter<100;iter++){
   const {H,g}=jacobian(t,e);if(Math.max(...g.map((v,j)=>t[j]<=1e-8&&v>=0||t[j]>=1-1e-8&&v<=0?0:Math.abs(v)))<1e-10*Math.max(1,Math.sqrt(e.sse))){converged=true;break;}
   let delta;try{delta=solve(H.map((row,i)=>row.map((v,j)=>v+(i===j?lambda*Math.max(H[i][i],1e-12):0))),g.map(v=>-v));}catch{lambda*=10;if(lambda>1e14)break;continue;}
   const q=t.map((v,i)=>clip(v+delta[i])),next=evaluate(q);
   if(next.sse<e.sse){const rel=(e.sse-next.sse)/Math.max(e.sse,1e-30);t=q;e=next;lambda=Math.max(1e-12,lambda/3);if(next.sse<1e-24||rel<1e-11&&Math.max(...delta.map(Math.abs))<1e-5)converged=true;}
   else{lambda*=10;if(lambda>1e14)break;}
  }
  summary.push({objective:e.sse,converged,iterations:iter,parameters:e.params});if(!best||e.sse<best.e.sse)best={t,e,converged,iterations:iter};
 }
 const {t,e,converged,iterations}=best,boundary=t.some(v=>v<1e-5||v>1-1e-5);let cov=null,se=null,correlation=null,cond=null;
 try{const H=jacobian(t,e).H,B=inverse(H);cond=condition(H,B);if(converged&&!boundary&&cond<1e10&&opts.covariance!==false){const s=e.sse/(n-k),d=e.params.map((v,i)=>(hi[i]-lo[i])*(defs[i].log?v:1));cov=B.map((row,i)=>row.map((v,j)=>finite(v*s*d[i]*d[j])));se=cov.map((row,i)=>Math.sqrt(Math.max(0,row[i])));correlation=cov.map((row,i)=>row.map((v,j)=>se[i]>0&&se[j]>0?v/(se[i]*se[j]):null));}}catch{}
 const residual=observed.map((v,i)=>v-e.pred[i]);return {parameters:e.params,prediction:e.pred,residual,objective:e.sse,rmse:Math.sqrt(mean(residual.map(v=>v*v))),converged,iterations,boundary,condition:Number.isFinite(cond)?cond:null,covariance:cov,standardErrors:se,correlation,starts:summary,df:n-k};
}
function impedance(f,params,model){
 positive(f,'Frequency (Hz)');const [rs,r,q,alpha=1]=params,w=2*Math.PI*f;
 if(model==='rs')return [rs,0];
 if(model==='rcw'){const sigma=positive(alpha,'Warburg coefficient'),zre=positive(r,'Rct')+sigma/Math.sqrt(w),zim=-sigma/Math.sqrt(w),den=zre*zre+zim*zim,g=zre/den,b=-zim/den+w*positive(q,'Cdl'),d=g*g+b*b;return [finite(rs+g/d),finite(-b/d)];}
 positive(r,'Rct');positive(q,model==='cpe'?'CPE Q':'Cdl');const a=model==='cpe'?alpha:1;if(!(a>0&&a<=1))fail('CPE alpha must lie in (0,1].');
 const m=q*w**a,g=1/r+m*Math.cos(Math.PI*a/2),b=m*Math.sin(Math.PI*a/2),den=g*g+b*b;return [finite(rs+g/den),finite(-b/den)];
}
function eis(f,re,im,model,defs,weight='absolute'){
 check(f);check(re);check(im);if(f.length!==re.length||f.length!==im.length||f.length<6||f.length>3000||new Set(f).size<6||f.some(x=>x<=0))fail('Use 6–3000 distinct positive-frequency complete complex observations.');if(!['rs','rc','cpe','rcw'].includes(model)||!['absolute','modulus'].includes(weight))fail('Unsupported circuit or weighting.');
 const expected=model==='rs'?1:model==='rc'?3:4;if(defs.length!==expected||defs.some(d=>d.lo<=0))fail('Specify positive circuit bounds.');if(model==='cpe'&&defs[3].hi>1)fail('CPE exponent ≤1.');
 const obs=f.flatMap((_,i)=>[re[i],im[i]]),weights=weight==='modulus'?f.flatMap((_,i)=>{const a=Math.hypot(re[i],im[i]);positive(a,'Impedance modulus for weighting');return [1/a,1/a];}):undefined;
 const fit=boundedFit(obs,p=>f.flatMap(v=>impedance(v,p,model)),defs,{weights});
 const rows=f.map((v,i)=>[v,re[i],im[i],fit.prediction[i*2],fit.prediction[i*2+1],fit.residual[i*2],fit.residual[i*2+1]]);
 return {...fit,rows,weight};
}
// Separate finite-window linear RC consistency diagnostic, not equivalent-circuit identification.
// Log-spaced relaxation times are fixed; real coefficients are solved jointly for Re and Im.
function kkConsistency(f,re,im,count=8){
 check(f);check(re);check(im);
 if(f.length!==re.length||f.length!==im.length||f.length<6||f.length>3000||new Set(f).size!==f.length||f.some(v=>v<=0))fail('Use 6–3000 distinct positive frequencies with complete complex values.');
 if(!Number.isInteger(count)||count<3||count>20||count+1>=2*f.length)fail('Choose 3–20 relaxation terms, fewer coefficients than real observations.');
 const lo=1/(2*Math.PI*Math.max(...f)),hi=1/(2*Math.PI*Math.min(...f)),tau=Array.from({length:count},(_,i)=>lo*(hi/lo)**(i/(count-1)));
 const scale=f.map((_,i)=>Math.hypot(re[i],im[i]));if(scale.some(v=>!Number.isFinite(v)||v<=0))fail('Nonzero finite impedance magnitude required for relative residuals.');
 const columns=Array.from({length:count+1},(_,k)=>f.flatMap((v,i)=>{if(!k)return [1/scale[i],0];const x=2*Math.PI*v*tau[k-1],d=1+x*x;return [1/d/scale[i],-x/d/scale[i]];}));
 const obs=f.flatMap((_,i)=>[re[i]/scale[i],im[i]/scale[i]]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),q=[],upper=Array.from({length:columns.length},()=>Array(columns.length).fill(0));
 // Twice-reorthogonalized modified Gram–Schmidt avoids squaring the condition number.
 for(let k=0;k<columns.length;k++){let v=columns[k].slice(),original=Math.sqrt(dot(v,v));for(let pass=0;pass<2;pass++)for(let j=0;j<k;j++){const c=dot(q[j],v);upper[j][k]+=c;v=v.map((x,i)=>x-c*q[j][i]);}const norm=Math.sqrt(dot(v,v));if(!(norm>original*1e-10))fail('Relaxation basis is numerically rank deficient. Reduce the number of terms or expand frequency coverage.');upper[k][k]=norm;q.push(v.map(x=>x/norm));}
 const coefficients=Array(columns.length).fill(0),rhs=q.map(v=>dot(v,obs));for(let i=coefficients.length-1;i>=0;i--){let v=rhs[i];for(let j=i+1;j<coefficients.length;j++)v-=upper[i][j]*coefficients[j];coefficients[i]=finite(v/upper[i][i]);}
 const rows=f.map((v,i)=>{let a=coefficients[0],b=0;for(let j=0;j<tau.length;j++){const x=2*Math.PI*v*tau[j],d=1+x*x;a+=coefficients[j+1]/d;b-=coefficients[j+1]*x/d;}return [v,re[i],im[i],a,b,(re[i]-a)/scale[i],(im[i]-b)/scale[i]];});
 const rmse=Math.sqrt(rows.reduce((s,r)=>s+r[5]**2+r[6]**2,0)/(2*rows.length));return {rows,rmse,tau,coefficients};
}
function commonPotential(x,y,lines,target,maxGap){
 if(x.length!==y.length||x.length!==lines.length||x.length<2)fail('Select matched potential/current rows and original source lines.');
 check(x);finite(target,'Target potential');positive(maxGap,'Maximum interpolation gap');
 const direction=monotonic(x);if(target<Math.min(x[0],x.at(-1))||target>Math.max(x[0],x.at(-1)))fail('Target is outside selected scan; no extrapolation.');
 for(let i=0;i<x.length;i++){if(x[i]===target){finite(y[i],'Current at target');return {value:y[i],method:'exact',lines:[lines[i],lines[i]],bracket:[x[i],x[i]],fraction:0,direction};}
 if(i&&((direction>0&&x[i-1]<target&&target<x[i])||(direction<0&&x[i-1]>target&&target>x[i]))){if(Math.abs(x[i]-x[i-1])>maxGap)fail('Potential bracket exceeds specified interpolation gap.');if(lines[i]!==lines[i-1]+1)fail('Source lines are not adjacent; no interpolation across an excluded or missing acquisition interval.');const a=finite(y[i-1],'Lower-bracket current'),b=finite(y[i],'Upper-bracket current'),fraction=(target-x[i-1])/(x[i]-x[i-1]);return {value:finite(a+fraction*(b-a)),method:'linear',lines:[lines[i-1],lines[i]],bracket:[x[i-1],x[i]],fraction,direction};}}
 fail('No target bracket found.');
}
function xpsFraction(a,b,sa,sb){finite(a,'Area A');finite(b,'Area B');positive(sa,'Factor A');positive(sb,'Factor B');if(a<0||b<0||a+b===0)fail('Require nonnegative areas and nonzero adjusted total.');const aa=a/sa,bb=b/sb,den=aa+bb;positive(den,'Adjusted total');return finite(aa/den);}
function peak(x,h,c,w,kind,mix=.5){
 const u=(x-c)/positive(w,'FWHM'),g=Math.exp(-4*Math.LN2*u*u),l=1/(1+4*u*u);
 if(kind==='gaussian')return h*g;if(kind==='lorentzian')return h*l;if(kind==='pseudoVoigt'&&mix>=0&&mix<=1)return h*((1-mix)*g+mix*l);fail('Invalid peak profile or mixing fraction.');
}
function peakArea(h,w,kind,mix=.5){const g=w*Math.sqrt(Math.PI/(4*Math.LN2)),l=Math.PI*w/2;return h*(kind==='gaussian'?g:kind==='lorentzian'?l:(1-mix)*g+mix*l);}
function peaks(x,y,kind,defs,mix=.5){
 monotonic(x);check(y);if(x.length!==y.length||defs.length%3!==0||defs.length<3||defs.length>9||!['gaussian','lorentzian','pseudoVoigt'].includes(kind)||mix<0||mix>1)fail('Fit 1–3 peaks with explicit height, center and FWHM bounds and fixed mixing fraction.');
 for(let i=2;i<defs.length;i+=3)positive(defs[i].lo,'FWHM lower bound');
 const fit=boundedFit(y,p=>x.map(v=>{let s=0;for(let i=0;i<p.length;i+=3)s+=peak(v,p[i],p[i+1],p[i+2],kind,mix);return s;}),defs);
 const components=[];for(let i=0;i<defs.length;i+=3){const [h,c,w]=fit.parameters.slice(i,i+3);components.push({height:h,center:c,fwhm:w,area:peakArea(h,w,kind,mix),prediction:x.map(v=>peak(v,h,c,w,kind,mix))});}return {...fit,components,kind,mix};
}
function mixture(a,b,y){check(a);check(b);check(y);if(a.length!==b.length||a.length!==y.length||a.length<3)fail('Aligned sample and two references required.');const d=a.map((v,i)=>v-b[i]),z=y.map((v,i)=>v-b[i]),den=d.reduce((s,v)=>s+v*v,0);if(!(den>1e-20*Math.max(a.reduce((s,v)=>s+v*v,0),b.reduce((s,v)=>s+v*v,0))))fail('Reference spectra are indistinguishable; mixture not identifiable.');const f=Math.max(0,Math.min(1,d.reduce((s,v,i)=>s+v*z[i],0)/den)),prediction=b.map((v,i)=>v+f*d[i]);return {fractionA:f,fractionB:1-f,boundary:f===0||f===1,prediction,residual:y.map((v,i)=>v-prediction[i])};}
function absorbance(values,percent){check(values);return values.map(x=>{const t=percent?x/100:x;if(!(t>0&&t<=1))fail('Transmittance must lie in (0,1] or (0,100] percent.');return -Math.log10(t);});}
function xrd(twoTheta,wavelength,fwhm,inst,K=.9){if(!(twoTheta>0&&twoTheta<180))fail('2θ must be between 0 and 180 degrees.');positive(wavelength,'Wavelength (Å)');positive(K,'Shape factor');const th=twoTheta*Math.PI/360,d=wavelength/(2*Math.sin(th));let size=null;if(fwhm!==null){positive(fwhm,'FWHM');if(!Number.isFinite(inst)||inst<0||fwhm<=inst)fail('Observed Gaussian FWHM must exceed instrument broadening.');size=K*wavelength*.1/(Math.sqrt(fwhm*fwhm-inst*inst)*Math.PI/180*Math.cos(th));}return {dAngstrom:d,sizeNm:size};}
function rrde(disk,ring,N,recovery,dblank,rblank,floor){
 if(!(N>0&&N<=1&&recovery>0&&recovery<=1))fail('Calibrated collection and independent ring recovery must lie in (0,1].');[dblank,rblank].forEach(v=>finite(v));positive(floor,'Minimum cathodic disk magnitude');return disk.map((d,i)=>{const r=ring[i];if(d===null||r===null)return {disk:null,ring:null,n:null,yield:null,valid:false,reason:'Missing observation'};const D=-(finite(d)-dblank),R=(finite(r)-rblank)/(N*recovery),den=D+R;if(D<floor||R<0||den<=floor)return {disk:D,ring:R,n:null,yield:null,valid:false,reason:'Sign or denominator threshold'};const n=4*D/den,yieldPct=200*R/den;return {disk:D,ring:R,n,yield:yieldPct,valid:R<=D,reason:R>D?'Outside two-product balance; un-clipped estimate':'Within stated two-product balance'};});
}
function projectEntry(dataset,view){
 const s=dataset.source;return {id:dataset.id,source:{filename:s.filename,origin:s.origin,sha256:s.sha256,hashBasis:s.hashBasis,rawText:s.rawText,settings:s.settings,mapping:s.mapping},metadata:dataset.metadata,recipe:view.recipe};
}
const PROJECT_LIMIT=10_000_000,MAX_DATASETS=8;
function projectText(entries,title,notes,analyses={},plotSettings={},workspace={}){
 if(!entries.length||entries.length>MAX_DATASETS)fail('Project must contain 1–8 datasets.');const doc={format:'electrochem-atlas-project',schemaVersion:1,softwareVersion:ATLAS_VERSION,createdAt:new Date().toISOString(),title:String(title).slice(0,200),notes:String(notes).slice(0,10000),datasets:entries.map(e=>projectEntry(e.dataset,e.view)),analyses,plotSettings,workspace};const out=JSON.stringify(doc);if(new TextEncoder().encode(out).length>PROJECT_LIMIT)fail('Project exceeds 10 MB limit.');return out;
}
async function openProject(text){
 if(typeof text!=='string'||new TextEncoder().encode(text).length>PROJECT_LIMIT)fail('Project exceeds 10 MB limit.');let doc;try{doc=JSON.parse(text);}catch{fail('Invalid project JSON.');}
 if(!doc||doc.format!=='electrochem-atlas-project'||doc.schemaVersion!==1)fail('Unsupported project schema; no automatic migration.');if(!Array.isArray(doc.datasets)||doc.datasets.length<1||doc.datasets.length>MAX_DATASETS||typeof doc.title!=='string'||doc.title.length>200||typeof doc.notes!=='string'||doc.notes.length>10000)fail('Invalid project fields or dataset count.');
 const seen=new Set(),entries=[];for(const item of doc.datasets){const s=item?.source;if(!s||typeof item.id!=='string'||typeof s.rawText!=='string'||!['original file bytes','decoded input text encoded as UTF-8'].includes(s.hashBasis)||typeof s.sha256!=='string'||!Array.isArray(item.recipe)||!s.settings||!Array.isArray(s.mapping))fail('Invalid dataset manifest.');const opts={filename:s.filename,origin:s.origin,settings:s.settings,mapping:s.mapping,metadata:item.metadata};
 const bytes=s.hashBasis==='original file bytes'?new TextEncoder().encode(s.rawText):null,dataset=bytes?await atlasData.importBytes({...opts,bytes}):await atlasData.importText({...opts,text:s.rawText});
 if(dataset.id!==item.id||dataset.source.sha256!==s.sha256||seen.has(dataset.id))fail('Dataset hash/ID mismatch or duplicate: project data not restored.');seen.add(dataset.id);const view=atlasData.replay(dataset,item.recipe);entries.push({dataset,view,bytes});
 }
 // Saved analysis/plot results are untrusted metadata, not executed or accepted as fresh fits.
 const safeConfig=(x,depth=0)=>{if(depth>8)fail('Project configuration too deeply nested.');if(x===null||typeof x==='boolean'||typeof x==='string'&&x.length<=1000||typeof x==='number'&&Number.isFinite(x))return x;if(Array.isArray(x)&&x.length<=100)return x.map(v=>safeConfig(v,depth+1));if(x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length<=100)return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,safeConfig(v,depth+1)]));fail('Invalid saved configuration.');};
 const analyses=doc.analyses===undefined?{}:safeConfig(doc.analyses),plotSettings=doc.plotSettings===undefined?{}:safeConfig(doc.plotSettings),workspace=doc.workspace===undefined?{}:safeConfig(doc.workspace);
 if(!workspace||typeof workspace!=='object'||Array.isArray(workspace))fail('Invalid workspace configuration.');
 if(workspace.activeDatasetId!==undefined&&(typeof workspace.activeDatasetId!=='string'||!seen.has(workspace.activeDatasetId)))fail('Saved active dataset does not exist in project.');
 return {title:doc.title,notes:doc.notes,entries,analyses,plotSettings,workspace,softwareVersion:typeof doc.softwareVersion==='string'?doc.softwareVersion.slice(0,80):'unknown'};
}
return Object.freeze({F,stats,t95,linear,weightedLinear,linearIntervals,ratio,monotonic,integral,aligned,polynomial,filter,derivative,scanSegments,extraProcess,boundedFit,impedance,eis,kkConsistency,commonPotential,xpsFraction,peak,peakArea,peaks,mixture,absorbance,xrd,rrde,projectText,openProject,PROJECT_LIMIT,MAX_DATASETS,workerSource:()=>researchEngine.toString()});
})();
