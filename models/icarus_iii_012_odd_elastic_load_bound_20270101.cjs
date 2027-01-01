'use strict';
let checks=0;
function check(ok,why){if(!ok)throw Error(why);checks++}
const near=(x,y,rt=3e-11,at=1e-12)=>Math.abs(x-y)<=at+rt*Math.max(Math.abs(x),Math.abs(y));
function optimum(dx,dy,kappa,R,m=1){
 const sx=Math.sqrt(dx),sy=Math.sqrt(dy),s=sx*sy;
 const a=R*Math.sqrt(2*sy/(sx+sy)),b=R*Math.sqrt(2*sx/(sx+sy));
 const w=kappa/(Math.sqrt(s)*(sx+sy)),L=s,K=m*w*w;
 const P=kappa*kappa*R*R/(sx+sy)**2;
 const Pc=kappa*kappa*R*R/(2*(dx+dy)),Pdirect=kappa*kappa*R*R/(4*Math.min(dx,dy));
 const cx=dx+L,cy=dy+L;
 const Pact=kappa*w*a*b,Pi=.5*w*w*(dx*a*a+dy*b*b),PL=L*w*w*R*R;
 const dmin=Math.min(dx,dy),wPaid=Pact/(kappa*R*R),loadPaid=kappa/wPaid-dmin,Ppaid=loadPaid*wPaid*wPaid*R*R;
 check(loadPaid>=0&&near((loadPaid+dmin)*wPaid*wPaid*R*R,Pact),'equal paid mechanical input');
 check(near((loadPaid+dmin)*wPaid*R,kappa*R),'equal paid RMS force');
 check(Ppaid>=P-1e-12&&Ppaid<=Pact+1e-12,'equal paid conventional comparison');
 check(near((a*a+b*b)/2,R*R),'RMS deformation');
 check(near(P,PL)&&near(PL,Pi)&&near(Pact,Pi+PL),'matched power ledger');
 check(near(cx*w*a,kappa*b)&&near(cy*w*b,kappa*a),'pointwise force balance coefficients');
 check(near(cx*cy*w*w,kappa*kappa),'characteristic factorization');
 const poly=[m*m,m*(cx+cy),2*m*K+cx*cy,K*(cx+cy),K*K+kappa*kappa];
 const fact=[m*m,m*(cx+cy),m*m*w*w+cx*cy+m*m*w*w,m*(cx+cy)*w*w,(m*m*w*w+cx*cy)*w*w];
 for(let i=0;i<5;i++)check(near(poly[i],fact[i]),'factored linear dynamics');
 const B=m*(cx+cy),C=m*m*w*w+cx*cy,disc=B*B-4*m*m*C;
 const stableMax=disc<0?-B/(2*m*m):(-2*C)/(B+Math.sqrt(disc));
 check(stableMax<0,'remaining quadratic poles stable');
 check(P<=Pdirect+1e-12&&P>=Pc-1e-12,'comparators');
 check(P/Pc<=2+1e-12,'max twofold');
 for(let j=0;j<360;j++){
  const t=2*Math.PI*j/360,qx=a*Math.cos(t),qy=b*Math.sin(t),vx=-w*a*Math.sin(t),vy=w*b*Math.cos(t),ax=-w*w*qx,ay=-w*w*qy;
  check(near(m*ax+cx*vx+K*qx,-kappa*qy),'x dynamics');
  check(near(m*ay+cy*vy+K*qy,kappa*qx),'y dynamics');
 }
 // Independent shape grid with each shape's analytic best frequency.
 let gridBest=0;
 for(let j=0;j<=10000;j++){
  const f=j/10000,A=R*Math.sqrt(2*f),B=R*Math.sqrt(2*(1-f));
  const Z=dx*A*A+dy*B*B;
  const w0=kappa*A*B/Z,pg=kappa*w0*A*B-.5*w0*w0*Z;
  gridBest=Math.max(gridBest,pg);
  check(pg<=P+1e-12,'shape grid upper');
 }
 return {dx,dy,kappa,R,m,a,b,omega:w,matched_isotropic_load:L,resonant_spring:K,P_max:P,P_active:Pact,P_intrinsic:Pi,P_circular:Pc,P_direct_one_axis:Pdirect,equal_paid_direct:{omega:wPaid,load:loadPaid,P_output:Ppaid,P_output_over_odd:Ppaid/P,active_input:Pact},elliptic_over_circular:P/Pc,elliptic_over_direct:P/Pdirect,dynamic_other_max_real:stableMax,grid_best:gridBest};
}
const results=[1,2,10,100,10000].map(y=>optimum(1,y,1,1));
const si=optimum(.1,10,10,.01,.02);
// Largest harmonic eigenvalue per unit RMS radius; use stable det/trace form for positive root.
function lambda(dx,dy,k,w){
 if(w===0)return 0;
 const a=-dx*w*w,b=-dy*w*w,c=k*w;
 return (a+b)/2+Math.hypot((a-b)/2,c);
}
const finitePeriods=[];
for(const d of [1,10,100]){
 const opt=optimum(1,d,1,1);
 const crit=1/Math.sqrt(d);
 for(const base of [.25*opt.omega,.7*opt.omega,opt.omega,1.3*opt.omega,1.01*crit]){
  let best=0,nBest=0;
  for(let n=1;n*base<crit;n++){
   const v=lambda(1,d,1,n*base);if(v>best){best=v;nBest=n}
  }
  check(best<=opt.P_max+1e-12,'finite-period bound');
  check(lambda(1,d,1,crit*1.01)<=1e-12,'above cutoff');
  if(near(base,opt.omega))check(near(best,opt.P_max),'attained frequency');
  finitePeriods.push({ratio:d,fundamental:base,cutoff:crit,best_harmonic:nBest,max_power:best});
 }
}
let seed=17012027;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
let maxParsevalError=0,largestRatio=-Infinity;
for(const dy of [1,2,10,100,1e4]){
 const dx=1,k=1,R=1,Pbound=k*k*R*R/(Math.sqrt(dx)+Math.sqrt(dy))**2;
 for(let trial=0;trial<120;trial++){
  const fundamental=(.03+1.5*rnd())/Math.sqrt(dy);
  const rows=Array.from({length:5},()=>Array.from({length:4},()=>2*rnd()-1));
  let rms=0;for(const row of rows)for(const a of row)rms+=a*a/2;
  const scale=R/Math.sqrt(rms);
  for(const r of rows)for(let j=0;j<4;j++)r[j]*=scale;
  let pa=0,pi=0,amp=0;
  for(let j=0;j<rows.length;j++){
   const [xc,xs,yc,ys]=rows[j],w=(j+1)*fundamental,X=xc*xc+xs*xs,Y=yc*yc+ys*ys;
   const aj=k*w*(xc*ys-xs*yc),ij=w*w*(dx*X+dy*Y)/2,Rj=(X+Y)/2;
   pa+=aj;pi+=ij;amp+=Rj;
   check(aj-ij<=lambda(dx,dy,k,w)*Rj+1e-10,'individual harmonic eigenvalue');
  }
  check(near(amp,R*R),'parseval amplitude');
  check(pa-pi<=Pbound+1e-10,'mixed loop upper');
  check(-pi<=0,'passive odd coefficient zero');
  largestRatio=Math.max(largestRatio,(pa-pi)/Pbound);
  let na=0,ni=0,nr=0;
  for(let j=0;j<256;j++){
   let x=0,y=0,vx=0,vy=0;const theta=2*Math.PI*j/256;
   for(let n=1;n<=rows.length;n++){
    const [xc,xs,yc,ys]=rows[n-1],c=Math.cos(n*theta),s=Math.sin(n*theta),w=n*fundamental;
    x+=xc*c+xs*s;y+=yc*c+ys*s;vx+=w*(-xc*s+xs*c);vy+=w*(-yc*s+ys*c);
   }
   na+=k*(x*vy-y*vx)/256;ni+=(dx*vx*vx+dy*vy*vy)/256;nr+=(x*x+y*y)/256;
  }
  check(near(pa,na,1e-9,1e-10)&&near(pi,ni,1e-9,1e-10)&&near(amp,nr,1e-9,1e-10),'independent time quadrature');
  maxParsevalError=Math.max(maxParsevalError,Math.abs(pa-na),Math.abs(pi-ni),Math.abs(amp-nr));
 }
}
console.log(JSON.stringify({scope:'ideal fixed odd elastic coefficient, anisotropic viscous damping, RMS deformation and paid active work; not measured device',checks,normalized_results:results,synthetic_SI:si,fixed_period_controls:finitePeriods,mixed_periodic_paths:600,max_absolute_time_quadrature_error:maxParsevalError,largest_random_path_ratio:largestRatio},null,2));
