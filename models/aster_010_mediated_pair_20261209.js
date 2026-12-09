// ASTER-010: Node.js, no dependencies.
function main(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const near=(a,b,m,tol=2e-8)=>ck(Math.abs(a-b)<tol*Math.max(1,Math.abs(a),Math.abs(b)),m);
 // Dimensionless time u=Jt/hbar, detuning d=delta/J. A,M,B amplitudes.
 function exact(d,u){
  const w=Math.hypot(d,Math.sqrt(8)),z=w*u/2,ph=-d*u/2;
  const cr=Math.cos(ph),ci=Math.sin(ph),c=Math.cos(z),s=Math.sin(z);
  const br=cr*c-ci*d/w*s,bi=ci*c+cr*d/w*s;
  const mr=ci*2/w*s,mi=-cr*2/w*s;
  return [(br+1)/2,bi/2,mr,mi,(br-1)/2,bi/2];
 }
 function rhs(y,d){return [y[3],-y[2],y[1]+d*y[3]+y[5],-y[0]-d*y[2]-y[4],y[3],-y[2]]}
 function rk(y,d,dt){
  let a=rhs(y,d),b=rhs(y.map((v,i)=>v+dt*a[i]/2),d),c=rhs(y.map((v,i)=>v+dt*b[i]/2),d),e=rhs(y.map((v,i)=>v+dt*c[i]),d);
  return y.map((v,i)=>v+dt*(a[i]+2*b[i]+2*c[i]+e[i])/6);
 }
 function pops(y){return [0,2,4].map(i=>y[i]**2+y[i+1]**2)}
 const D=1,J=.05,g=1,p=(1-D/Math.hypot(D,g))/2,Ein=2*D*p;
 let lines=["ASTER-010; gap Delta=1, J/Delta=.05, initial quench g/Delta=1; hbar=1.",
 "k delta/Delta Jt/hbar peak_mid_conditional integrated_mid_Jt final_transfer Woff_peak/Ein dephased_recovery_battery_detuned_pct source_detuned_pct"];
 let count=0,maxerr=0;
 for(const k of [1,2,4,8,16,32,64]){
  const d=Math.sqrt(8)*(k-1)/Math.sqrt(2*k-1),delta=J*d,T=Math.PI*Math.sqrt(2*k-1)/Math.sqrt(2),peak=4/(d*d+8);
  ck(delta<D,"ordered spectrum");
  let y=[1,0,0,0,0,0],N=2000*k,dt=T/N,peakNum=0,integral=0,prev=0;
  for(let i=0;i<=N;i++){
   const u=i*dt,q=pops(y),a=exact(d,u);
   near(q.reduce((x,y)=>x+y),1,"normalization");
   for(let j=0;j<6;j++)maxerr=Math.max(maxerr,Math.abs(y[j]-a[j]));
   if(i>0)integral+=dt*(prev+q[1])/2;prev=q[1];peakNum=Math.max(peakNum,q[1]);
   // Relative interaction energy: 2 Re(A*M + M*B).
   const vk=2*(y[0]*y[2]+y[1]*y[3]+y[2]*y[4]+y[3]*y[5]);
   near(d*q[1]+vk,0,"Hamiltonian energy");
   for(const place of ["battery","source"]){
    const midBat=place==="battery"?D+delta:D,midSource=place==="battery"?D:D+delta;
    const eb=p*(midBat*q[1]+2*D*q[2]),es=p*(2*D*q[0]+midSource*q[1]),wOff=-p*J*vk;
    near(eb+es,Ein+wOff,"switch ledger");
    const prob=[1-p*(q[1]+q[2]),p*q[1],p*q[2]],sorted=[...prob].sort((a,b)=>b-a);
    const work=eb-midBat*sorted[1]-2*D*sorted[2];
    ck(work>=-2e-8&&work<=Ein+wOff+2e-8,"ergotropy bound");
   }
   count++;
   if(i<N)y=rk(y,d,dt);
  }
  near(peakNum,peak,"peak");near(integral,peak*T/2,"integral");near(pops(y)[2],1,"revival");near(pops(y)[1],0,"final leakage");
  lines.push([k,delta,T,peak,integral,pops(y)[2],delta*peak/(2*D),100*(D-delta)/(2*D),50].map(x=>x.toFixed(9)).join(" "));
 }
 ck(maxerr<2e-8,"RK4 exact match: "+maxerr);
 lines.push(`PASS ${count} time samples, two detuning placements each; max RK4 amplitude mismatch ${maxerr.toExponential(6)}; normalization, energy, work, ergotropy, peak and integrated intermediate occupancy, exact revival.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
