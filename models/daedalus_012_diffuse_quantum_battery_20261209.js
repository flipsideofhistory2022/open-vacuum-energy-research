/* DAEDALUS-012: node models/daedalus_012_diffuse_quantum_battery_20261209.js */
function run(){
 const o=[],log=(...x)=>o.push(x.join(" ")),f=x=>x.toPrecision(9);
 // u=sin(theta)^2; normalized detuning a(u-u0). Lambertian incident flux uniform in u.
 const J=(a,u0)=>a===0?1:(Math.atan(a*(1-u0))+Math.atan(a*u0))/a;
 const gain=(a,u0,b,g=3)=>b+(g-b)*J(a,u0);
 const acrit=(b,u0)=>{if(b>=1)return Infinity;let l=0,h=1;while(gain(h,u0,b)>1)h*=2;for(let i=0;i<80;i++){let m=(l+h)/2;if(gain(m,u0,b)>1)l=m;else h=m;}return(l+h)/2;};
 for(const b of [.2,.5,.8]){log("background",b,"normal_tuned_max_a",f(acrit(b,0)),"diffuse_optimized_max_a",f(acrit(b,.5)));for(const a of [1,3,5,10,20,50])log("background",b,"a",a,"normal_tuned_mean_gain",f(gain(a,0,b)),"midpoint_tuned_mean_gain",f(gain(a,.5,b)));}
 const lam=625,neff=1.7,shift=lam/(2*neff*neff);
 log("illustrative_lambda_nm",lam,"effective_index",neff,"first_order_full_hemisphere_shift_nm",f(shift));
 for(const w of [5,10,20,40]){let a=shift/w;log("HWHM_nm",w,"a",f(a),"normal_mean_gain_b0.5",f(gain(a,0,.5)),"midpoint_mean_gain_b0.5",f(gain(a,.5,.5)));}
 log("required_HWHM_nm_for_b0.5_normal",f(shift/acrit(.5,0)),"required_HWHM_nm_midpoint",f(shift/acrit(.5,.5)));
 let seed=29,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 for(let i=0;i<1000;i++){let a=30*rand(),u=rand(),b=rand(),num=0,n=4096;for(let j=0;j<n;j++)num+=1/(1+(a*((j+.5)/n-u))**2)/n;err=Math.max(err,Math.abs(num-J(a,u)));if(gain(a,u,b)>gain(a,.5,b)+1e-12)throw Error("midpoint optimum");if(gain(a,u,b)>3+1e-12)throw Error("peak bound");}
 log("random_quadrature_tests",1000,"max_abs_integration_error",f(err),"midpoint_optimum_checks_passed");
 return o.join("\n")+"\n";
}
process.stdout.write(run());
