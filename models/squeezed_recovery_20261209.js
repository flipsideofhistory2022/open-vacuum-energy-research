// OVER single-mode squeezed vacuum work recovery; Node.js, no dependencies.
function run(){
 const check=(x,m)=>{if(!x)throw Error(m)};
 function evalState(r,eta,theta){
  const n=Math.sinh(r)**2, A=0.5+eta*n,B=eta*Math.sinh(r)*Math.cosh(r);
  const nu=Math.sqrt(0.25+eta*(1-eta)*n);
  const W=A-nu;
  const phaseW=A-Math.sqrt(nu*nu+B*B*Math.sin(2*theta)**2);
  return {n,N:eta*n,nu,W,phaseW,s:0.5*Math.atanh(B/A),lost:(1-eta)*n,passive:nu-0.5};
 }
 const lines=["r=1; energies in units of hbar*omega; eta is power transmissivity",
 "eta     input        received     work_max     passive      lost         recovered/input"];
 for(const eta of [0,0.1,0.25,0.5,0.75,0.9,1]){
  const x=evalState(1,eta,0);
  lines.push([eta,x.n,x.N,x.W,x.passive,x.lost,x.W/x.n].map(v=>v.toFixed(9)).join(" "));
 }
 lines.push("r=1 eta=0.5; fixed squeezing axis, optimal signed amplitude");
 for(const deg of [0,15,30,45]){
  const x=evalState(1,0.5,deg*Math.PI/180);
  lines.push(`${deg} deg: ${x.phaseW.toFixed(9)}`);
 }
 let count=0;
 for(let i=0;i<=50;i++)for(let j=0;j<=50;j++){
  const r=i/25,eta=j/50,x=evalState(r,eta,0),A=0.5+x.N,B=eta*Math.sinh(r)*Math.cosh(r);
  check(x.W>=-1e-12&&x.W<=x.N+1e-12,"work bound");
  check(Math.abs(x.W+x.passive+x.lost-x.n)<1e-12,"energy balance");
  check(Math.abs(A*Math.cosh(2*x.s)-B*Math.sinh(2*x.s)-x.nu)<1e-12,"inverse squeeze minimum");
  for(const theta of [0,Math.PI/12,Math.PI/6,Math.PI/4]){
   const y=evalState(r,eta,theta),b=B*Math.cos(2*theta),s=0.5*Math.atanh(b/A);
   check(y.phaseW>=-1e-12&&y.phaseW<=x.W+1e-12,"phase bound");
   check(Math.abs(A-(A*Math.cosh(2*s)-b*Math.sinh(2*s))-y.phaseW)<1e-12,"phase optimum");
  }
  if(i===0||j===0)check(Math.abs(x.W)<1e-12,"vacuum or complete loss");
  if(j===50)check(Math.abs(x.W-x.n)<1e-12,"lossless reversibility");
  count++;
 }
 for(const eta of [0.1,0.25,0.5,0.75,0.9]){
  const x=evalState(0.001,eta,0);
  check(Math.abs(x.W/x.n-eta*eta)<1e-6,"weak-squeeze limit");
 }
 lines.push(`All checks passed: ${count} squeezing/loss points, four phase cases per point, five weak-squeezing limits.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
