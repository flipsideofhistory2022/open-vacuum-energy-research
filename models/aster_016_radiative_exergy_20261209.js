// ASTER-016: Node.js, no dependencies.
function main(){
 const k=1.380649e-23,h=6.62607015e-34,c=299792458,T0=300,P=1.4e-12,A=.02e-12,sigma=2*Math.PI**5*k**4/(15*h**3*c*c);
 const ck=(x,m)=>{if(!x)throw Error(m)},n=x=>1/Math.expm1(x),s=n=>n===0?0:Math.log1p(n)+n*Math.log1p(1/n);
 const ex=(x,a,b)=>x*(a-b)-s(a)+s(b);
 const pet=T=>{let d=T-T0;return sigma*d*d*(2*T0*T0+8*T0*d/3+d*d)};
 function quad(T,N,trans=1){
  let B=0,U=0,dx=80/N,rat=T/T0;
  for(let i=0;i<N;i++){let x=(i+.5)*dx,b=n(x),a=b+trans*(n(x/rat)-b),v=ex(x,a,b);ck(v>=-1e-12,"positive mode exergy");B+=x*x*v*dx;U+=x*x*x*(a-b)*dx;}
  const scale=2*Math.PI*(k*T0)**4/(h**3*c*c);return [B*scale,U*scale];
 }
 function rf(T,N=4000,trans=1){
  let sum=0,energy=0,lo=1e9,hi=2e9,df=(hi-lo)/N;
  for(let i=0;i<N;i++){let f=lo+(i+.5)*df,x=h*f/(k*T0),b=n(x),a=b+trans*(n(x/(T/T0))-b);sum+=k*T0*ex(x,a,b)*df;energy+=h*f*(a-b)*df;}
  return [sum,energy];
 }
 let lines=["ASTER-016: target inferred 1.4 pW, reference 300 K; ideal independent thermal modes, no measured coupling.","Stefan constant "+sigma.toExponential(10),"T_K | blackbody exergy W/m2 | projected .02um2 pW | required equivalent area um2 | net energy W/m2 | RF 1-2GHz single mode exergy pW | independent channels needed"];
 let count=0,err=0;
 for(let T of [280,290,299,300,301,310,320,350,400,600]){
  let B=pet(T),[q,u]=quad(T,12000),[r,w]=rf(T);
  let rel=Math.abs(q-B)/Math.max(B,1e-10);err=Math.max(err,rel);ck(rel<1e-7,"Petela quadrature "+T+" "+rel);
  ck(Math.abs(u-sigma*(T**4-T0**4))<1e-6*Math.max(1,Math.abs(u)),"energy spectrum");
  let ray=k*T0*(T/T0-1-Math.log(T/T0))*1e9;ck(Math.abs(r-ray)<1e-6*Math.max(ray,1e-25),"RJ limit "+T+" "+r+" "+ray);
  lines.push([T,B,B*A*1e12,B>0?P/B*1e12:Infinity,u,r*1e12,r>0?Math.ceil(P/r):Infinity].map(x=>x.toExponential(9)).join(" "));count++;
 }
 lines.push("Thermal attenuator at reference T: T | transmission | exergy W/m2 | fraction of unattenuated | RF fraction");
 for(let T of [290,301,310,350,600])for(let a of [0,.01,.1,.5,1]){
  let [q]=quad(T,12000,a),[r]=rf(T,4000,a),[r0]=rf(T);ck(q<=a*pet(T)+1e-8&&r<=a*r0+1e-23,"convexity");
  if(a===0)ck(q===0&&r===0,"thermal replacement");lines.push([T,a,q,q/pet(T),r/r0].map(x=>x.toExponential(9)).join(" "));count++;
 }
 for(let a of [.01,.1,.5,1]){let [q]=quad(300.1,16000,a);ck(Math.abs(q/pet(300.1)/a**2-1)<.002,"quadratic limit");count++;}
 lines.push("Hypothetical one photon -> at most one external electron; 300 K gross incident photon flux, projected area; not net current.");
 for(let E of [.1,.2,.3,.5]){
  let e=1.602176634e-19,x0=E*e/(k*T0),N=20000,dx=(100-x0)/N,z=0;
  for(let i=0;i<N;i++){let x=x0+(i+.5)*dx;z+=x*x*n(x)*dx;}
  let flux=2*Math.PI*(k*T0)**3/(h**3*c*c)*z,amps=e*flux*A;
  lines.push([E,flux,amps,20e-9/(e*flux)*1e12].map(x=>x.toExponential(9)).join(" "));count++;
 }
 lines.push("PASS "+count+" cases; maximum relative Petela error "+err.toExponential(9)+"; energy spectrum, RJ limit, positivity, convexity, equilibrium and attenuation scaling.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
