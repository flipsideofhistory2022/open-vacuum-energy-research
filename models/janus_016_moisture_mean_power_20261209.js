function run(){
 const A=1e-4,R=47,t=120000,Q=1.43,E=.16,peak=6.69,Ip=Math.sqrt(peak*A/R),V=R*Ip,P=E/t,lo=R*Q*Q/t,hi=V*Q;
 const vals={peak_W:peak*A,peak_load_A:Ip,peak_load_V:V,mean_A:Q/t,estimated_mean_W:P,estimated_mean_W_m2:P/A,peak_to_mean:peak*A/P,estimated_charge_weighted_V:E/Q,conditional_min_J:lo,conditional_max_J:hi,conditional_min_W_m2:lo/t/A,conditional_max_W_m2:hi/t/A,minimum_active_seconds:R*Q*Q/E,estimated_1W_area_m2:A/P,redox_increment_over_oneway:(.86-.42)/.02};
 for(const [k,v] of Object.entries(vals))if(!Number.isFinite(v))throw Error(k);
 const out=Object.entries(vals).map(([k,v])=>k+"="+v.toPrecision(10));
 let seed=16016;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<1000;i++){let q=0,e=0,imax=0;for(let j=0;j<100;j++){let x=rand();q+=x;e+=x*x;imax=Math.max(imax,x)}if(e+1e-10<q*q/100||e>imax*q+1e-10)throw Error("moment inequality");}
 out.push("1000 random nonnegative current traces satisfy moment bounds.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
