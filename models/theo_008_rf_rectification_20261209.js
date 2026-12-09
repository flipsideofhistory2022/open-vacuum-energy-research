// Theo OVER: imposed classical AC rectification benchmark. Run with Node.js.
function run(){
 const check=(x,m)=>{if(!x)throw Error(m)},target=1.4e-12;
 function model(R,beta,vrms,N=512){
  const g=2*beta,amp=Math.SQRT2*vrms,z=g*amp;
  let M=0,K=0;
  for(let i=0;i<N;i++){const c=Math.cos(2*Math.PI*i/N),v=Math.exp(z*c);M+=v/N;K+=c*v/N}
  let lo=0,hi=Math.log(M);
  for(let i=0;i<70;i++){const x=(lo+hi)/2;if(M*Math.exp(-x)*(1-x)>1)lo=x;else hi=x}
  const x=(lo+hi)/2,u=x/g,J=(M*Math.exp(-x)-1)/(R*g);
  const out=u*J,rf=amp*Math.exp(-x)*K/(R*g),diss=rf-out;
  check(out>=-1e-25&&diss>=-1e-25,"passive energy bound");
  if(vrms>0){
   let d=0;for(let i=0;i<N;i++){const v=amp*Math.cos(2*Math.PI*i/N)-u;d+=v*Math.expm1(g*v)/(R*g*N)}
   check(Math.abs(d-diss)<1e-10*Math.max(rf,1e-20),"direct energy balance");
  }
  return {out,rf,u,J,z};
 }
 function solve(R,beta){
  const weak=(4*R*target/beta**2)**.25;
  let lo=0,hi=2*weak;
  for(let i=0;i<70;i++){const v=(lo+hi)/2;if(model(R,beta,v).out<target)lo=v;else hi=v}
  const v=(lo+hi)/2,x=model(R,beta,v),y=model(R,beta,v,1024);
  check(Math.abs(x.out-target)<1e-20,"target");
  check(Math.abs(x.rf-y.rf)<1e-10*x.rf,"quadrature");
  return [R,beta,weak,v,x.rf,target/x.rf,x.u,x.z];
 }
 let lines=["R_ohm beta_A_per_W weak_Vrms exact_Vrms absorbed_RF_W efficiency load_voltage_V gamma_Vpeak"];
 for(const R of [13000,100000,1000000])for(const beta of [0.5,5,50])lines.push(solve(R,beta).map(v=>v.toExponential(8)).join(" "));
 let count=0;
 for(const R of [13000,100000,1000000])for(const beta of [0.5,5,50])for(let i=0;i<=100;i++){model(R,beta,i/(100*2*beta));count++}
 for(const beta of [.5,5,50]){const R=13000,v=.001/(2*beta),x=model(R,beta,v);check(Math.abs(x.out/(beta*beta*v**4/(4*R))-1)<1e-5,"weak output limit");check(Math.abs(x.rf/(v*v/R)-1)<1e-5,"weak RF limit")}
 lines.push(`All checks passed: ${count} driven cases, nine target solves and three weak-drive limits.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
