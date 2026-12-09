/* DAEDALUS-005: node models/daedalus_005_gyrator_crosstalk_20261209.js */
function run(){
 const out=[],log=(...x)=>out.push(x.join(" ")),f=x=>x.toPrecision(9);
 // normalized k=gamma=kB=1; m = physical m*k/gamma^2.
 function calc(h,t,c,m,e,l){
  const D=h-t,a=1-2*e,b=h+t,H=1+m*(c*c-l*l);
  const j=(-c*a*D+l*b)/(2*H),P=-2*l*j,leak=2*e*(1-e)*D/m;
  const Qh=leak-j*(a*c+l),Qc=-leak+j*(a*c-l);
  return {j,P,Qh,Qc,leak,eta:Qh>0?P/Qh:0,S:-Qh/h-Qc/t};
 }
 function opt(h,t,c,m,e){let a=c*(1-2*e)*(h-t),b=h+t,D=1+m*c*c;return a/(b+Math.sqrt(b*b-a*a*m/D));}
 function cov(h,t,c,m,e,l){
  const A=[[0,0,1,0],[0,0,0,1],[-1/m,-(c+l)/m,-1/m,0],[-(c-l)/m,-1/m,0,-1/m]];
  const M=Array.from({length:16},()=>Array(17).fill(0));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const row=M[4*i+j];for(let k=0;k<4;k++){row[4*k+j]+=A[i][k];row[4*i+k]+=A[j][k];}row[16]=i===j&&i>=2?-2*(i===2?h-e*(h-t):t+e*(h-t))/(m*m):0;}
  for(let i=0;i<16;i++){let p=i;for(let j=i+1;j<16;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];let z=M[i][i];if(z===0)throw Error("singular");for(let k=i;k<17;k++)M[i][k]/=z;for(let j=0;j<16;j++)if(j!==i){let a=M[j][i];for(let k=i;k<17;k++)M[j][k]-=a*M[i][k];}}
  return M.map(r=>r[16]);
 }
 const h=350,t=300,c=.9,m=1e-4,scale=1.380649e-23*1000;
 const baseline=calc(h,t,c,m,0,opt(h,t,c,m,0));
 for(const e of [0,1e-7,1e-6,1e-5,1e-4,1e-3,.01,.1,.5]){
  const l=opt(h,t,c,m,e),z=calc(h,t,c,m,e,l);log("cross_fraction",e,"load_over_k",f(l),"power_W",f(z.P*scale),"hot_W",f(z.Qh*scale),"eff_pct",f(100*z.eta),"eff_retention",f(z.eta/baseline.eta),"direct_leak_W",f(z.leak*scale));
 }
 for(const target of [.9,.5,.1]){let lo=0,hi=.5;for(let i=0;i<100;i++){const e=(lo+hi)/2,z=calc(h,t,c,m,e,opt(h,t,c,m,e));if(z.eta>=target*baseline.eta)lo=e;else hi=e;}log("retention",target,"cross_fraction_limit",f(lo),"ppm",f(lo*1e6));}
 let seed=123456,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0,ledger=0,checks=0;
 for(let i=0;i<1000;i++){
 const t=100+300*rand(),h=t+1+200*rand(),c=.05+.9*rand(),m=10**(-4+5*rand()),e=.49*rand(),l=opt(h,t,c,m,e),z=calc(h,t,c,m,e,l),C=cov(h,t,c,m,e,l);
 const qh=(1-e)*(h/m-C[10])+e*(h/m-C[15]),qc=e*(t/m-C[10])+(1-e)*(t/m-C[15]);
 err=Math.max(err,Math.abs(C[3]-z.j)/Math.max(1,Math.abs(z.j)),Math.abs(qh-z.Qh)/Math.max(1,Math.abs(z.Qh)),Math.abs(qc-z.Qc)/Math.max(1,Math.abs(z.Qc)));
 ledger=Math.max(ledger,Math.abs(z.Qh+z.Qc-z.P)/Math.max(1,z.Qh));
 if(z.S<-1e-9||z.P<0||z.eta>1-t/h+1e-10)throw Error("thermo");
 for(let k=0;k<=100;k++){let y=calc(h,t,c,m,e,k/100*c*(1-2*e)*(h-t)/(h+t));if(y.P>z.P+1e-9)throw Error("optimization");checks++;}
 }
 if(err>1e-7||ledger>1e-10)throw Error("cross-check");
 log("independent_16x16_covariance_solves",1000,"load_grid_checks",checks,"max_scaled_covariance_error",f(err),"first_law_relative_residual",f(ledger));
 const equal=calc(300,300,.9,.01,0,.05);log("equal_temperature_forced_load_power_normalized",f(equal.P),"equal_temperature_unloaded_power",calc(300,300,.9,.01,0,0).P);
 return out.join("\n")+"\n";
}
process.stdout.write(run());
