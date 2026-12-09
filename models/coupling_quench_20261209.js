// OVER two-mode coupling cycle. Run: node models/coupling_quench_20261209.js
// Dimensionless hbar=bare omega=mass=1; no packages.
function run(){
 const check=(ok,m)=>{if(!ok)throw Error(m)};
 // hbar=omega0=mass=1. Two normal modes, each with covariance [X,P,C].
 function w2(kind,k){return kind==="cross"?[1+k,1-k]:[1,1+2*k]}
 function ground(q){let w=Math.sqrt(q);return [1/(2*w),w/2,0]}
 function energy(v,q){return (v[1]+q*v[0])/2}
 function step(v,q,dt){
  const w=Math.sqrt(q),c=Math.cos(w*dt),s=Math.sin(w*dt),a=c,b=s/w,d=-w*s;
  return [a*a*v[0]+b*b*v[1]+2*a*b*v[2],d*d*v[0]+a*a*v[1]+2*d*a*v[2],a*d*v[0]+b*a*v[1]+(a*a+b*d)*v[2]];
 }
 function cycle(kind,k,T,steps){
  const init=w2(kind,k), V=init.map(ground), eg=V.reduce((a,v,i)=>a+energy(v,init[i]),0),on=eg-1;
  let off=0;
  for(let i=0;i<2;i++){
   let v=V[i],q=init[i];
   if(T===0){off+=energy(v,1)-energy(v,q)}
   else {
    for(let j=0;j<steps;j++){
     const qmid=w2(kind,k*(1-(j+0.5)/steps))[i];
     off+=energy(v,qmid)-energy(v,q);
     v=step(v,qmid,T/steps);q=qmid;
    }
    off+=energy(v,1)-energy(v,q);
   }
   V[i]=v;
   check(Math.abs(v[0]*v[1]-v[2]**2-0.25)<1e-8,"symplectic determinant");
  }
  const excess=V.reduce((a,v)=>a+energy(v,1)-0.5,0);
  const photon=excess/2; // identical bare oscillators, normal basis at 45 degrees
  check(excess>=-1e-9,"bare ground bound");
  check(Math.abs(on+off-excess)<1e-8,"cycle work balance");
  check(Math.abs(off-(1+excess-eg))<1e-8,"off work");
  if(T===0){
   const formula=init.reduce((a,q)=>a+(Math.sqrt(q)+1/Math.sqrt(q)-2)/4,0);
   check(Math.abs(excess-formula)<1e-12,"quench closed form");
  }
  return {on,off,excess,photon,net:on+off-excess};
 }
 let lines=["kind k ramp_time on_work off_work excitation bare_photons net_input_after_perfect_recovery"];
 for(const [kind,k] of [["cross",0.2],["cross",0.8],["cross",0.95],["spring",0.8],["spring",4]]){
  for(const T of [0,1,5,20]){
   const x=cycle(kind,k,T,4000),y=cycle(kind,k,T,8000);
   check(Math.abs(x.excess-y.excess)<1e-5,"ramp convergence");
   lines.push([kind,k,T,...Object.values(y).map(v=>v.toFixed(9))].join(" "));
  }
 }
 let count=0;
 for(let i=0;i<=20;i++)for(const kind of ["cross","spring"])for(const T of [0,0.5,2,10]){
  const k=kind==="cross"?i*0.049:i*0.25;
  cycle(kind,k,T,1500);count++;
 }
 lines.push(`All checks passed: ${count} grid cases plus 20 paired-resolution ramp comparisons.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
