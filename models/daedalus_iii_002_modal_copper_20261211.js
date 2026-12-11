// DAEDALUS-III-002; node models/daedalus_iii_002_modal_copper_20261211.js
function run(){
 const Rc=300,Rm=700,Vpeak=19.9,Vrms=Vpeak/Math.sqrt(2),A=Vrms**2/(4*Rm),x=Rm/Rc;
 const clamp=z=>Math.max(0,Math.min(1,z));
 function port(weight,gamma,f){
  const a=A*weight,z=gamma*x*f;
  if(f===0||gamma===0||weight===0)return{P:0,coil:0,damp:4*a,source:4*a,Rload:null,current:0};
  const r=Rc/f,m=gamma*Rm,v=Math.sqrt(gamma*weight)*Vrms,R=r+m,I=v/(r+R+m);
  const P=I*I*R,coil=I*I*r,damp=(v-m*I)**2/m,source=v*(v-m*I)/m;
  if(Math.abs(P+coil+damp-source)>1e-12||Math.abs(P-a*z/(1+z))>1e-12||P>a+1e-12)throw Error("port ledger");
  return{P,coil,damp,source,Rload:R,current:I};
 }
 function pair(rho,gm,gp,a){
  const modes=[port(1-rho,gm,a),port(1+rho,gp,1-a)];
  const s=Object.fromEntries(["P","coil","damp","source"].map(k=>[k,modes.reduce((v,m)=>v+m[k],0)]));
  if(Math.abs(s.source-s.P-s.coil-s.damp)>1e-12||s.P>2*A+1e-12)throw Error("pair ledger");
  return{rho,gm,gp,a,...s,eff:s.P/s.source,modes};
 }
 function optimum(rho,gm,gp){
  let qm=gm*x,qp=gp*x,sm=Math.sqrt((1-rho)*qm),sp=Math.sqrt((1+rho)*qp),den=sm*qp+sp*qm;
  let a=den===0?(sm>=sp?1:0):clamp((sm*(1+qp)-sp)/den);
  return [pair(rho,gm,gp,a),pair(rho,gm,gp,0),pair(rho,gm,gp,1)].reduce((b,c)=>c.P>b.P?c:b);
 }
 function robust(r,gm,gp){
  const a=[0,1,optimum(-r,gm,gp).a,optimum(r,gm,gp).a,gp/(gm+gp)];
  return a.map(a=>{const low=pair(-r,gm,gp,a),high=pair(r,gm,gp,a);return{a,low,high,worst:Math.min(low.P,high.P)}}).reduce((b,c)=>c.worst>b.worst?c:b);
 }
 const p0=port(1,1,.5),baseline={P:2*p0.P,coil:2*p0.coil,damp:2*p0.damp,source:2*p0.source,eff:p0.P/p0.source};
 const samples=[];let checks=0,maxGap=0,seed=523761;
 const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<160;i++){
  let rho=2*rand()-1,gm=.05+3*rand(),gp=.05+3*rand(),r=rand();
  let o=optimum(rho,gm,gp),w=robust(r,gm,gp),grid=-1,gridRobust=-1;
  for(let j=0;j<=1000;j++){let a=j/1000;grid=Math.max(grid,pair(rho,gm,gp,a).P);gridRobust=Math.max(gridRobust,Math.min(pair(-r,gm,gp,a).P,pair(r,gm,gp,a).P));checks+=3}
  if(o.P+1e-12<grid||w.worst+1e-12<gridRobust)throw Error("optimization");
  maxGap=Math.max(maxGap,o.P-grid,w.worst-gridRobust);
 }
 for(let gp of [.5,1,2])for(let rho of [-1,-.75,-.5,0,.5,.75,1]){let o=optimum(rho,2,gp),diff=pair(rho,2,gp,1),common=pair(rho,2,gp,0);samples.push({gp,rho,optimum:o,differential:diff,common,margin:o.P-baseline.P,ratio:o.P/baseline.P})}
 const robustCases=[.5,1,2].map(gp=>({gp,...robust(1,2,gp)}));
 const diffThreshold=1-(1+2*x)/(2+x);
 if(pair(1,2,1,1).P!==0||Math.abs(optimum(0,2,2).P-2*A*x/(1+x))>1e-12||Math.abs(robust(1,2,2/3).worst-baseline.P)>1e-12)throw Error("null or threshold");
 // Same full-copper effective modal coupling and force source => exact conventional modal equivalent.
 for(const v of robustCases)if(Math.abs(v.low.P-v.high.P)>1e-12)throw Error("endpoint equality");
 return{source:{Rc_ohm:Rc,Rm_ohm:Rm,Voc_peak_V:Vpeak,Voc_rms_V:Vrms,frequency_Hz:98.5,available_per_mode_W:A,x,reference:"https://doi.org/10.3390/app12031166"},baseline,samples,robustCases,differential_break_even_rho:diffThreshold,robust_balanced_threshold_gamma_plus:2/3,checks:{grid_evaluations:checks,max_analytic_minus_grid_W:maxGap,random_cases:160,seed_initial:523761}};
}
console.log(JSON.stringify(run(),null,2));
