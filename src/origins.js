// Origins of electrocatalytic activity: SI calculations; illustrative, unidirectional quasi-steady state.
const origins=(()=>{
 const F=96485.33212,NA=6.02214076e23;
 const reactions={OER:{n:4,s:4,reactant:"OH⁻",product:"O₂",c:100,d:5.3e-9,cp:.25,dp:2e-9,critical:1.25},ORR:{n:4,s:1,reactant:"O₂",product:"H₂O (effective)",c:.25,d:2e-9,cp:0,dp:2e-9,critical:1},HER:{n:2,s:2,reactant:"H⁺ (acidic HER)",product:"H₂",c:100,d:9.3e-9,cp:0,dp:4.5e-9,critical:1},HOR:{n:2,s:1,reactant:"H₂",product:"H⁺ (effective)",c:.8,d:4.5e-9,cp:0,dp:9.3e-9,critical:1},CO2RR:{n:2,s:1,reactant:"CO₂",product:"CO",c:33,d:1.9e-9,cp:0,dp:2e-9,critical:1}};
 const surfaces=["top","side","internal"];
 const surface=()=>({rough:1,density:10,active:1,blocked:0,tof:10,b:60,activation:0,mid:300,width:40,order:1,util:1});
 const defaults=(reaction="OER")=>{const x=reactions[reaction];return {reaction,geometry:"microdisk",radius:5,height:5,recess:5,internal:0,exposed:1,mode:"kinetic",D:x.d,C:x.c,Dp:x.dp,Cp:x.cp,critical:x.critical,delta:100,rpm:1600,nu:1e-6,inhibit:1,activity:1,etaRef:300,scan:0,cap:20,top:surface(),side:surface(),internalSurface:surface()};};
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 const number=(v,d,l,h)=>typeof v==="number"&&Number.isFinite(v)?clamp(v,l,h):d;
 const surfaceBounds={rough:[1,1000],density:[0,1e4],active:[0,1],blocked:[0,1],tof:[0,1e5],b:[20,300],activation:[0,1],mid:[0,700],width:[1,300],order:[0,4],util:[0,1]};
 const bounds={radius:[.005,10000],height:[0,10000],recess:[0,10000],internal:[0,1000],exposed:[.001,1],D:[1e-12,1e-7],C:[0,2000],Dp:[1e-12,1e-7],Cp:[0,100],critical:[0,100],delta:[.01,10000],rpm:[1,10000],nu:[1e-8,1e-3],inhibit:[0,1000],activity:[0,100],etaRef:[0,700],scan:[0,10],cap:[0,1000]};
 const geometries=["planar","microdisk","nanodisk","hemisphere","sphere","cylinder","recessed","supported","porous","rde"];
 const modes=["kinetic","reactant","product-cap","inhibition","combined","accumulation"];
 function validate(raw={}){
  if(!raw||typeof raw!=="object")raw={};
  const p=defaults(Object.hasOwn(reactions,raw.reaction)?raw.reaction:"OER");
  if(geometries.includes(raw.geometry))p.geometry=raw.geometry;
  if(modes.includes(raw.mode))p.mode=raw.mode;
  if(p.reaction!=="OER"&&!["kinetic","reactant"].includes(p.mode))p.mode="reactant";
  for(const [k,[l,h]] of Object.entries(bounds))p[k]=number(raw[k],p[k],l,h);
  for(const k of ["top","side","internalSurface"])for(const [q,[l,h]] of Object.entries(surfaceBounds))p[k][q]=number(raw[k]?.[q],p[k][q],l,h);
  return p;
 }
 function geometry(p){
  const r=p.radius*1e-6,h=p.height*1e-6,foot=Math.PI*r*r;
  const spherical=["sphere","hemisphere","supported"].includes(p.geometry);
  let top=(spherical?(p.geometry==="sphere"?4:2)*foot:foot)*p.exposed;
  let side=p.geometry==="cylinder"?2*Math.PI*r*h*p.exposed:0;
  let inside=p.geometry==="porous"?foot*p.internal*p.exposed:0;
  const exposed=top+side;
  return {r,foot,exposed,areas:[top,side,inside],accessible:[top*p.top.rough,side*p.side.rough,inside*p.internalSurface.rough]};
 }
 // G is volume/time, such that molar flux = G (Cb-Cs). External envelope only.
 function conductance(p,D,g=geometry(p)){
  const r=g.r,A=g.foot,delta=p.delta*1e-6;
  switch(p.geometry){
   case "planar":case "porous":return D*A/delta;
   case "rde":return .620*A*D**(2/3)*p.nu**(-1/6)*Math.sqrt(p.rpm*Math.PI/30);
   case "sphere":return 4*Math.PI*D*r;
   case "hemisphere":return 2*Math.PI*D*r;
   case "recessed":return 1/(1/(4*D*r)+p.recess*1e-6/(D*A));
   // Conservative shared disk-envelope approximation, not an exact solution.
   case "cylinder":case "supported":case "microdisk":case "nanodisk":return 4*D*r;
  }
 }
 function at(p,eta){
  const x=reactions[p.reaction],g=geometry(p),ss=[p.top,p.side,p.internalSurface];
  const G=conductance(p,p.D,g),Gp=conductance(p,p.Dp,g);
  const supply=x.n*F/x.s*G*p.C,headroom=Math.max(0,p.critical-p.Cp),removal=x.n*F*Gp*headroom;
  const react=["reactant","combined"].includes(p.mode),product=p.mode==="product-cap",inhibition=["inhibition","combined"].includes(p.mode);
  const populations=ss.map((s,i)=>g.accessible[i]*s.density*1e-6*s.active*(1-s.blocked)*s.util*(s.activation?1/(1+Math.exp(-(eta-s.mid)/s.width)):1));
  const tofs=ss.map(s=>s.tof*10**((eta-p.etaRef)/s.b)*p.activity**s.order);
  const intrinsic=populations.map((N,i)=>x.n*F*N*tofs[i]);
  const Ik=intrinsic.reduce((a,b)=>a+b,0);
  // Shared external concentrations; independent surface orders and common inhibition.
  function rates(I){
   const cs=react?Math.max(0,p.C-I*x.s/(x.n*F*G)):p.C;
   const cp=p.Cp+I/(x.n*F*Gp);
   const ratio=react?(p.C>0?cs/p.C:0):1;
   const inhibit=inhibition?1/(1+p.inhibit*Math.max(0,cp-p.Cp)):1;
   return intrinsic.map((v,i)=>v*(react&&p.C===0?0:ratio**ss[i].order)*inhibit);
  }
  let I=Ik,contributions=intrinsic.slice();
  if(react||product||inhibition){
   let hi=Math.min(Ik,react?supply:Infinity,product?removal:Infinity),lo=0;
   // Solve I=sum rates(I) with a hard product ceiling only in explicit cap mode.
   for(let j=0;j<64;j++){const m=(lo+hi)/2;if(rates(m).reduce((a,b)=>a+b,0)>m)lo=m;else hi=m;}
   I=(lo+hi)/2;
   const v=rates(I),sum=v.reduce((a,b)=>a+b,0);contributions=v.map(z=>sum?z/sum*I:0);
  }
  const sites=populations.reduce((a,b)=>a+b,0),accessible=g.accessible.reduce((a,b)=>a+b,0);
  const cap=accessible*p.cap*.01*p.scan;
  return {eta,Ik,I,cap,total:I+cap,sites,populations,tofs,contributions,geometry:g,accessible,supply,removal,G,Gp,cs:react?Math.max(0,p.C-I*x.s/(x.n*F*G)):null,cp:p.reaction!=="OER"||p.mode==="kinetic"?null:p.Cp+I/(x.n*F*Gp),rate:I/(x.n*F),tof:sites?I/(x.n*F*sites):0,intrinsicTOF:sites?Ik/(x.n*F*sites):0,fraction:Ik?I/Ik:1,tau:g.r*g.r/p.D};
 }
 function curve(p){return Array.from({length:141},(_,i)=>at(p,i*5));}
 function norm(row,mode){const g=row.geometry;return mode==="foot"?g.foot:mode==="exposed"?g.exposed:mode==="accessible"?row.accessible:1;}
 function value(row,mode,key="total"){const area=norm(row,mode);return area?row[key]/area*(mode==="current"?1:.1):0;}
 const copy=p=>JSON.parse(JSON.stringify(p));
 const each=(p,fn)=>[p.top,p.side,p.internalSurface].forEach(fn);
 const presets=[
 ["Double sites",p=>each(p,s=>s.density*=2)],["Double TOF",p=>each(p,s=>s.tof*=2)],["Block half of sites",p=>each(p,s=>s.blocked=.5)],["Half TOF",p=>each(p,s=>s.tof*=.5)],["Half sites and TOF",p=>each(p,s=>{s.density*=.5;s.tof*=.5;})],["Double sites and TOF",p=>each(p,s=>{s.density*=2;s.tof*=2;})],["Double sites, half TOF",p=>each(p,s=>{s.density*=2;s.tof*=.5;})],
 ["Double footprint",p=>p.radius*=Math.SQRT2],["Double radius",p=>p.radius*=2],["Double roughness",p=>each(p,s=>s.rough*=2)],["Half diffusivity",p=>{p.mode="reactant";p.D*=.5;}],["Double reactant concentration",p=>{p.mode="reactant";p.C*=2;}],["Increase product concentration",p=>{p.mode="product-cap";p.Cp=Math.min(p.critical,p.Cp+.5);}],["Half planar diffusion layer",p=>{p.geometry="planar";p.mode="reactant";p.delta*=.5;}],["Change Tafel slope",p=>each(p,s=>s.b*=1.5)],["Activate side surface",p=>{p.geometry="cylinder";p.side.active=1;}],["Top more active",p=>{p.geometry="cylinder";p.top.tof*=4;}],["Side more active",p=>{p.geometry="cylinder";p.side.tof*=4;}],["Potential-dependent activation",p=>each(p,s=>s.activation=1)],["Macroelectrode",p=>{p.geometry="planar";p.radius=1500;p.mode="reactant";}],["Nanoelectrode",p=>{p.geometry="nanodisk";p.radius=.05;p.mode="reactant";}],["Product-removal ceiling",p=>p.mode="product-cap"],["Reactant supply",p=>p.mode="reactant"],["Surface poisoning",p=>each(p,s=>s.blocked=.75)],["Combined changes",p=>{p.mode="combined";p.radius*=2;p.top.tof*=2;p.top.blocked=.4;}],["Capacitive background",p=>p.scan=.1],["Rotating disk",p=>{p.geometry="rde";p.radius=1500;p.mode="reactant";p.rpm=3200;}],["Accessible internal pores",p=>{p.geometry="porous";p.internal=5;p.internalSurface.util=.3;p.mode="reactant";}],["Double disk area, fixed sites",p=>{p.geometry="microdisk";p.radius*=Math.SQRT2;p.top.density*=.5;}],["Identical current: site–TOF trade-off",p=>each(p,s=>{s.density*=4;s.tof*=.25;})],["Distinct surface slopes",p=>{p.geometry="cylinder";p.top.b=60;p.side.b=120;}],["Shared diffusion envelope",p=>{p.geometry="cylinder";p.mode="reactant";p.height=p.radius*4;}],["Half site density",p=>each(p,s=>s.density*=.5)]];
 function experiment(p,index){const q=copy(p);presets[index]?.[1](q);return validate(q);}

 // Implicit cell-centred finite-volume, semi-infinite planar first-order sink
 // approximated by a finite domain with C(L)=Cb. Concentration in mol/m³.
 // Separate teaching mode: one external surface, no product feedback/migration.
 function planarTransient(raw,opt={}){
  const p=validate(raw),x=reactions[p.reaction],g=geometry({...p,geometry:"planar"});
  const scan=number(opt.scan,.05,.001,10),initial=number(opt.initial,0,0,695),final=number(opt.final,700,initial+5,700);
  const steps=Math.round(number(opt.steps,140,20,280)),cells=Math.round(number(opt.cells,240,40,960)),sub=Math.round(number(opt.substeps,8,2,64));
  const duration=(final-initial)*.001/scan,L=8*Math.sqrt(p.D*duration),dx=L/cells,dt=duration/(steps*sub),alpha=p.D*dt/(dx*dx);
  const old=new Float64Array(cells).fill(p.C),upper=new Float64Array(cells),rhs=new Float64Array(cells),next=new Float64Array(cells);
  const area=g.areas[0],accessible=g.accessible[0],C=p.C;
  const s=p.top,rows=[];let consumed=0,farIn=0;
  function step(eta){
   const active=s.activation?1/(1+Math.exp(-(eta-s.mid)/s.width)):1;
   const rate=accessible*s.density*1e-6*s.active*(1-s.blocked)*s.util*active*s.tof*10**((eta-p.etaRef)/s.b)*p.activity;
   const k=opt.diffusionLimit?Infinity:C>0&&area>0?x.s*rate/(area*C):0;
   const eff=k===0?0:1/(1/k+dx/(2*p.D)),beta=dt*eff/dx;
   let diag=1+alpha+beta;
   upper[0]=-alpha/diag;rhs[0]=old[0]/diag;
   for(let j=1;j<cells;j++){
    const last=j===cells-1;diag=1+(last?3:2)*alpha+alpha*upper[j-1];
    upper[j]=last?0:-alpha/diag;rhs[j]=(old[j]+(last?2*alpha*C:0)+alpha*rhs[j-1])/diag;
   }
   next[cells-1]=rhs[cells-1];
   for(let j=cells-2;j>=0;j--)next[j]=rhs[j]-upper[j]*next[j+1];
   const flux=eff*next[0],far=2*p.D*(C-next[cells-1])/dx;
   consumed+=flux*dt;farIn+=far*dt;
   old.set(next);
   return {I:x.n*F/x.s*area*flux,cs:opt.diffusionLimit?0:Math.max(0,next[0]-flux*dx/(2*p.D)),flux};
  }
  for(let i=1;i<=steps;i++){
   let z;for(let j=1;j<=sub;j++)z=step(initial+(final-initial)*((i-1)*sub+j)/(steps*sub));
   const eta=initial+(final-initial)*i/steps,t=i*duration/steps,cap=accessible*p.cap*.01*scan;
   rows.push({eta,t,I:z.I,cs:z.cs,cap,total:z.I+cap,cottrell:x.n*F/x.s*area*C*Math.sqrt(p.D/(Math.PI*t))});
  }
  const inventory=old.reduce((a,b)=>a+b,0)*dx,initialInventory=C*L;
  return {rows,scan,L,dx,dt,duration,area,cells,massResidual:inventory-initialInventory+consumed-farIn,initialInventory,edgeRatio:Math.sqrt(p.D*duration)/g.r};
 }
 // Lumped four-equivalent precursor teaching model. No claim of an OER elementary step.
 // External current during bias fills the precursor; at open circuit formation stops.
 function precursor({sites=1e-12,formation=1,turnover=.5,loss=.1,step=5,relax=10,coefficient=1,spectator=0}={}){
  const rows=[];let theta=0,formed=0,product=0,lost=0,t=0;
  for(let i=0;i<200;i++){
   const bias=i<100,dt=(bias?step:relax)/100,kf=bias?formation:0,k=kf+turnover+loss,equilibrium=k?kf/k:theta;
   const next=k?equilibrium+(theta-equilibrium)*Math.exp(-k*dt):theta;
   const integral=k?equilibrium*dt+(theta-equilibrium)*(-Math.expm1(-k*dt))/k:theta*dt;
   const fill=kf*(dt-integral);formed+=sites*fill;product+=sites*turnover*integral;lost+=sites*loss*integral;
   theta=next;t+=dt;
   rows.push({t,bias,theta,I:4*F*sites*kf*(1-theta),rate:sites*turnover*theta,signal:coefficient*theta+spectator,apparentTOF:theta>0?turnover:0});
  }
  return {rows,formed,product,lost,stored:sites*theta,residual:formed-product-lost-sites*theta};
 }
 return {F,NA,reactions,surfaces,surfaceBounds,bounds,geometries,modes,defaults,validate,geometry,conductance,at,curve,value,copy,presets,experiment,planarTransient,precursor};
})();
