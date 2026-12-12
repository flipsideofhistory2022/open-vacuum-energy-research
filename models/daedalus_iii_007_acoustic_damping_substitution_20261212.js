// DAEDALUS-III-007; node models/daedalus_iii_007_acoustic_damping_substitution_20261212.js
function run(){
 const ppk=[152000,125000],fHz=[33.1667,99.267],p=ppk.map(a=>a/(2*Math.SQRT2)),rho=64.114,c=396.97,target=100,rating=4e6;
 function opt(beta,m){if(beta<=0||m<0||m>1)throw Error("input");let z=Math.min(1-m,beta/2),eta=z*(1-z/beta);if(z>1-m+1e-12||z>beta||eta<0||eta>1)throw Error("constraint");return{beta,m,z,eta,absorbed_W_required:eta?target/eta:null,inphase_single_harmonic_L_s:eta?1000*target/(eta*p[0]):null,minimum_joint_inphase_RMS_L_s:eta?1000*target/(eta*Math.hypot(...p)):null}}
 const cases=[.5,1,2,5,10,100].map(b=>opt(b,.2)),main=opt(2,.2);
 let checks=0,maxGap=0,seed=25777;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return(seed+.5)/4294967296};
 for(let i=0;i<120;i++){let b=.01+20*rand(),m=rand(),o=opt(b,m),best=0,cap=Math.min(1-m,b);for(let j=0;j<=2000;j++){let z=cap*j/2000;best=Math.max(best,z*(1-z/b));checks++}if(best>o.eta+1e-12)throw Error("optimum");maxGap=Math.max(maxGap,o.eta-best);if(Math.abs((1-o.z)+o.z*o.z/b+o.eta-1)>1e-12)throw Error("ledger")}
 const x=p[0];const waves=[{description:"forward only",forward:x,reverse:0},{description:"equal in-phase standing components",forward:x/2,reverse:x/2},{description:"reverse only",forward:0,reverse:x}].map(a=>({...a,local_pressure:a.forward+a.reverse,net_intensity_W_m2:(a.forward**2-a.reverse**2)/(rho*c)}));
 return{source:{ppk_Pa:ppk,frequency_Hz:fHz,p_rms_Pa:p,rho,c,rating_W:rating,pressure_before_after_ppk_Pa:[535900,131000]},target,main,cases,local_pressure_counterexamples:waves,delta_compressor_W_max_if_aux1:99,delta_as_fraction_rated:99/rating,checks:{grid:checks,random_cases:120,maxGap,seed_initial:25777}}
}
console.log(JSON.stringify(run(),null,2));
