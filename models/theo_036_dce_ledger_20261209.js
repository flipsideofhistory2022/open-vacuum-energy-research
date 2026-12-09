// Node.js dependency-free.
function run(){
 const h=6.62607015e-34,k=1.380649e-23,ck=(x,m)=>{if(!x)throw Error(m)};
 const n=(f,T)=>T===0?0:1/Math.expm1(h*f/(k*T));
 // Each complementary pair is counted twice in total photon flux, once in pair flux.
 function integrate(f,a,T,N){let flux=0,power=0,baseline=0,work=0;for(let j=0;j<N;j++){let x=(j+.5)/N,nu=f*x,partner=f-nu,g=a*a*x*(1-x),z=g*(1+n(nu,T)+n(partner,T));flux+=z*f/N;power+=h*nu*z*f/N;baseline+=h*nu*n(nu,T)*f/N;if(j<N/2)work+=h*f*z*f/N;}ck(Math.abs(power-work)<=1e-10*Math.max(1e-30,power),"pair energy");return {flux,power,baseline,work}}
 let lines=["Theo 036 — ideal matched 1D DCE pair-production model; not measured output or efficiency.","f_GHz | velocity_ratio | vacuum photon_flux_s^-1 | vacuum_P_fW | hypothetical channels to 1.4pW"];
 let checks=0,maxerr=0;
 for(let f of [8e9,10e9,12e9])for(let a of [.01,.05,.1,.25]){let z=integrate(f,a,0,4096),F=f*a*a/6,P=h*f*f*a*a/12;ck(Math.abs(z.flux/F-1)<1e-6&&Math.abs(z.power/P-1)<1e-6,"vacuum quadrature");lines.push([f/1e9,a,F,P*1e15,Math.ceil(1.4e-12/P)].map(v=>v.toExponential(9)).join(" "));checks++}
 let f=10e9,a=.1,p0=h*f*f*a*a/12;
 lines.push("10 GHz, a=.1; T_K | paired excess power_fW | vacuum fraction of paired excess | band input thermal power_fW | pump work_fW");
 for(let T of [0,.02,.05,.1,1,4,300]){let u=integrate(f,a,T,2048),v=integrate(f,a,T,8192),err=Math.abs(u.power-v.power)/v.power;ck(err<1e-6&&v.power>=p0*(1-1e-10),"thermal quadrature");maxerr=Math.max(maxerr,err);lines.push([T,v.power*1e15,p0/v.power,v.baseline*1e15,v.work*1e15].map(x=>x.toExponential(9)).join(" "));checks++}
 let band=0;
 for(let b of [.01,.1,.2,.4,.8,1]){let num=0;for(let j=0;j<2048;j++){let x=(1-b)/2+(j+.5)*b/2048;num+=12*x*x*(1-x)*b/2048}let exact=(3*b-b**3)/2;ck(Math.abs(num-exact)<1e-6,"center bandwidth");lines.push(`centered fractional bandwidth ${b}: fraction of vacuum power ${exact}`);band++}
 let p=h*1e20*.25**2/12;lines.push(`Illustrative a=.25 at 10GHz: ${p*1e15} fW, ratio to separately mentioned nominal 100 pW drive scale=${p/1e-10}; NOT experimental efficiency.`);
 ck(integrate(f,0,300,100).power===0,"no modulation");
 lines.push(`PASS ${checks} spectral configurations, ${band} centered-band checks, zero-drive null; max paired thermal quadrature change ${maxerr}.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
