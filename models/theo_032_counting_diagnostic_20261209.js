// Node.js, dependency-free.
function run(){
 const e=1.602176634e-19,k=1.380649e-23,ck=(x,m)=>{if(!x)throw Error(m)};
 const I=77e-9,G=77e-9/73e-6,T=300,VT=k*T/e,S0=4*k*T*G;
 // one-sided PSD S=2 e^2 rate sum. Rates for illustrative equivalent voltage, not a device inference.
 const V=I/G,D=I/e,L=D/Math.tanh(V/(2*VT)),S=2*e*e*L;
 const lines=["Theo 032: conditional independent bidirectional electron tunnelling, synthetic scales from Theo 030 approximate graphical midpoint. No measured noise.",`G_S=${G} I_A=${I} T_K=${T} equivalent_V=${V}`,`thermal_PSD_A2_per_Hz=${S0} sqrt_PSD_A_per_sqrtHz=${Math.sqrt(S0)} rate_sum_per_s=${L} rate_diff_per_s=${D} relative_PSD_shift=${S/S0-1}`,"bin_s mean_total_events mean_net_events ideal_5SE_elapsed_s ideal_hours with_equal_Gaussian_variance_hours"];
 function req(l,d,dt,gauss=0,z=5){let a=l*dt,b=d*dt,v=a*(1+gauss),asvar=a+9*a*v+9*b*b+6*v**3;return {var:asvar,t:z*z*asvar/(b*b)*dt}}
 for(let dt of [1e-12,1e-11,1e-10,1e-9,1e-8,1e-7,1e-6]){let a=req(L,D,dt),b=req(L,D,dt,1);lines.push([dt,L*dt,D*dt,a.t,a.t/3600,b.t/3600].map(x=>x.toExponential(9)).join(" "))}
 // Verify exact central moments and influence variance using independent Poisson probability enumeration.
 function poisson(l){let p=[Math.exp(-l)];for(let i=1;i<100;i++)p.push(p[i-1]*l/i);return p}
 let n=0;for(let lp of [.05,.5,2,8])for(let lm of [.05,.5,2,8]){let p=poisson(lp),q=poisson(lm),d=lp-lm,a=lp+lm,mu=Array(7).fill(0),influence=0;
 for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++){let y=i-j-d,w=p[i]*q[j];for(let r=0;r<=6;r++)mu[r]+=w*y**r;influence+=w*(y**3-3*a*y-d)**2}
 let exact=a+9*a*a+9*d*d+6*a**3;ck(Math.abs(mu[0]-1)<1e-12&&Math.abs(mu[1])<1e-10&&Math.abs(mu[2]-a)<1e-9&&Math.abs(mu[3]-d)<1e-8&&Math.abs(influence-exact)<1e-7*Math.max(1,exact),"enumerated moments");n++;}
 // One-sided thermal/shot crossover and exact forward/backward balance with arbitrary positive rate scale.
 let m=0;for(let temp of [4,77,300,600])for(let bias of [-.04,-.001,-.000073,0,.000073,.001,.04])for(let scale of [.01,1,100]){let a=bias/(k*temp/e),f=scale*Math.exp(a/2),r=scale*Math.exp(-a/2),i=e*(f-r),s=2*e*e*(f+r);ck(Math.abs(i-s/(2*e)*Math.tanh(a/2))<1e-11*Math.max(e,Math.abs(i)),"detailed balance");ck(i*bias>=0,"work");m++}
 // Counterexample: real symmetric tunnel currents plus ideal noiseless physical parallel current.
 // Both mean and third cumulant could disagree, so not specific to readout offset.
 lines.push(`PASS ${n} independently enumerated Poisson moment cases, ${m} detailed-balance and work checks. Timing estimates asymptotic and optimistic; no measured bandwidth or amplifier model.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
