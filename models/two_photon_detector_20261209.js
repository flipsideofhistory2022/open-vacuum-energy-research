// OVER: resonant two-photon detector, single-mode squeezed vs thermal vs dephased.
// Node.js standard library only. Energies in hbar*omega; t is dimensionless g*t.
function run(){
 const check=(x,m)=>{if(!x)throw Error(m)};
 const M=600;
 function model(N,t){
  let c=Array(M+3).fill(0),p=Array(M+1).fill(0),q=Array(M+1).fill(0);
  c[0]=(1+N)**(-0.25);q[0]=1/(1+N);
  const z=Math.sqrt(N/(1+N));
  for(let m=0;m<=M;m++){
   p[m]=c[m]**2;
   if(m+2<=M)c[m+2]=-z*Math.sqrt((m+1)/(m+2))*c[m];
   if(m<M)q[m+1]=q[m]*N/(1+N);
  }
  let ps=0,pt=0,coh=0,meanS=0,meanT=0,m2s=0,m2t=0,ns=0,nt=0,remainS=0;
  for(let m=0;m<=M;m++){
   const angle=t*Math.sqrt(m*Math.max(0,m-1)),ex=Math.sin(angle)**2;
   ps+=p[m]*ex;pt+=q[m]*ex;
   coh+=c[m]*c[m+2]*Math.cos(angle)*Math.sin(t*Math.sqrt((m+2)*(m+1)));
   meanS+=m*p[m];meanT+=m*q[m];ns+=p[m];nt+=q[m];
   m2s+=m*(m-1)*p[m];m2t+=m*(m-1)*q[m];
   remainS+=p[m]*(m-2*ex);
  }
  const ergs=Math.hypot(1-2*ps,2*coh)-(1-2*ps),ergd=Math.max(0,4*ps-2);
  check(Math.abs(ns-1)<1e-10&&Math.abs(nt-1)<1e-10,"normalization");
  check(Math.abs(meanS-N)<1e-9&&Math.abs(meanT-N)<1e-9,"mean");
  check(Math.abs(m2s-(3*N*N+N))<1e-8&&Math.abs(m2t-2*N*N)<1e-8,"factorial moment");
  check(Math.abs(remainS+2*ps-N)<1e-9,"energy balance");
  check(coh*coh<=ps*(1-ps)+1e-12,"positivity");
  check(ergs>=ergd-1e-12&&ergs<=2*ps+1e-12&&2*ps<=N+1e-9&&2*pt<=N+1e-9,"energy/work bounds");
  return [ps,pt,Math.abs(coh),ergs,ergd,remainS];
 }
 let lines=["N   gt    P_squeezed   P_thermal    |rho_ge|      W_squeezed   W_dephased   field_remaining"];
 for(const N of [0,0.01,0.1,0.5,1,2])for(const t of [0.01,0.1,0.5,1]){
  let a=model(N,t);lines.push([N,t,...a].map(x=>x.toPrecision(8)).join(" "));
 }
 let count=0;
 for(let i=0;i<=20;i++)for(let j=0;j<=80;j++){model(i/10,j/40);count++}
 for(const N of [0.01,0.1,0.5,1,2]){
  const [s,t]=model(N,1e-5);
  check(Math.abs(s/1e-10-(3*N*N+N))<1e-5,"weak squeezed");
  check(Math.abs(t/1e-10-2*N*N)<1e-5,"weak thermal");
 }
 lines.push(`All checks passed: ${count} grid points, 24 tabulated cases, 5 weak-pulse comparisons.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
