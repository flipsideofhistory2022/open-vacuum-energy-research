// Theo OVER 010: lossless static three-port radiative routing benchmark.
// Run node models/theo_010_circulator_20261209.js
function run(){
 const k=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,tc=300,lo=.02,hi=.10;
 const check=(ok,m)=>{if(!ok)throw Error(m)};
 const n=(E,T)=>T===0?0:1/Math.expm1(E/(k*T));
 // Port order H,R,A. src[i] is the input port routed to output i.
 const perm=[[1,0,2],[2,0,1],[1,2,0],[0,1,2],[0,2,1],[2,1,0]];
 function calc(th,ta,v,src,N=1200){
  let J=[0,0,0],Q=[0,0,0],gross=0,S=0;
  for(let i=0;i<N;i++){
   const E=lo+(hi-lo)*(i+.5)/N,d=(hi-lo)/(N*h),occ=[n(E,th),n(E-v,tc),n(E,ta)],mu=[0,v,0],T=[th,tc,ta];
   for(let j=0;j<3;j++){
    const f=(occ[src[j]]-occ[j])*d,q=(E-mu[j])*f;
    J[j]+=f;Q[j]+=q;
    if(T[j]>0)S+=q/T[j];
   }
   gross+=E*occ[0]*d;
  }
  const P=v*J[1],hot=-Q[0];
  check(Math.abs(J.reduce((a,b)=>a+b,0))<1e-10*Math.max(1,...J.map(Math.abs)),"photon balance");
  check(Math.abs(Q.reduce((a,b)=>a+b,0)+P)<1e-10*Math.max(1,...Q.map(Math.abs),Math.abs(P)),"energy");
  if(th>0&&ta>0)check(S>=-1e-6,"entropy");
  if(ta===tc&&th>tc&&P>0)check(hot>0&&P/hot<=1-tc/th+1e-10,"Carnot");
  return {P,hot,ambient:Q[2],receiver:Q[1],S,gross,J};
 }
 function optimum(th,N){
  let a=0,b=Math.min(lo*.999,hi*(1-tc/th));
  for(let i=0;i<55;i++){let x=(2*a+b)/3,y=(a+2*b)/3;if(calc(th,tc,x,perm[0],N).P<calc(th,tc,y,perm[0],N).P)a=x;else b=y}
  return (a+b)/2;
 }
 const lines=["One ideal spectral channel 20-100 meV; Tc=Ta=300 K. All powers pW.","Th(K) V(mV) P_recip P_forward Qhot_recip Qhot_forward Qambient_forward eta_recip(%) eta_forward(%) P_reverse"];
 for(const th of [301,305,310,325,350,400]){
  const v=optimum(th,2400),v0=optimum(th,1200);
  check(Math.abs(v-v0)<1e-8,"bias convergence");
  const a=calc(th,tc,v,perm[0],2400),b=calc(th,tc,v,perm[1],2400),r=calc(th,tc,v,perm[2],2400);
  check(a.P===b.P&&b.hot>=a.hot&&r.P<=0,"comparison");
  check(Math.abs(b.hot-a.hot-b.ambient)<1e-9*Math.max(1,b.hot),"termination penalty");
  lines.push([th,v*1000,a.P*e*1e12,b.P*e*1e12,a.hot*e*1e12,b.hot*e*1e12,b.ambient*e*1e12,a.P/a.hot*100,b.P/b.hot*100,r.P*e*1e12].map(x=>x.toFixed(7)).join(" "));
 }
 let count=0;
 for(const th of [280,300,310,350])for(const ta of [280,300,320])for(let i=0;i<=20;i++)for(const src of perm){calc(th,ta,i*.0008,src,400);count++}
 const eq=calc(300,300,0,perm[1],2400);
 check(eq.P===0&&eq.hot===0&&eq.ambient===0&&eq.receiver===0&&eq.gross>0,"equilibrium circulation");
 lines.push(`Equilibrium clockwise gross thermal flux per link: ${(eq.gross*e*1e12).toFixed(7)} pW; net power and heat at each port exactly zero.`);
 lines.push(`All checks passed: ${count} parameter/permutation cases, six optimum and convergence comparisons, equilibrium control.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
