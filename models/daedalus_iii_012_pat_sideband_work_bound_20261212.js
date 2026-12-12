// DAEDALUS-III-012; node models/daedalus_iii_012_pat_sideband_work_bound_20261212.js
function run(){
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 function J(n,x){n=Math.abs(n);let t=1;for(let i=1;i<=n;i++)t*=x/(2*i);let sum=t;for(let k=1;k<80;k++){t*=-(x*x/4)/(k*(n+k));sum+=t;if(Math.abs(t)<1e-19)break}return sum}
 function I(v){return -Math.sign(v)*Math.max(0,1-Math.abs(Math.abs(v)-1)/.2)}
 function evalCase(v,d,x){let norm=0,dc=0,ac=0,avg=0;for(let n=-24;n<=24;n++){const p=J(n,x)**2,shift=v+n*d,i=I(shift);norm+=p;dc+=p*n*0+p*i;ac+=p*n*d*i;avg-=p*shift*i}return{v,d,x,norm,I_dc:dc,P_dc_out:-v*dc,P_ac_in:ac,P_net:-v*dc-ac,weighted_static_power:avg,static_at_same_v:-v*I(v)}}
 const examples=[evalCase(.2,.8,1),evalCase(1.8,.8,1),evalCase(1,.8,0),evalCase(0,.8,1)];
 let seed=8283,maxClosure=0,maxNorm=0,maxNet=-Infinity;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296};
 for(let j=0;j<2000;j++){let o=evalCase(4*rand()-2,.01+1.49*rand(),3*rand());maxNorm=Math.max(maxNorm,Math.abs(o.norm-1));maxClosure=Math.max(maxClosure,Math.abs(o.P_net-o.weighted_static_power));maxNet=Math.max(maxNet,o.P_net);assert(o.P_net<=1+1e-12&&Math.abs(o.norm-1)<1e-12&&Math.abs(o.P_net-o.weighted_static_power)<1e-12,"convex bound")}
 assert(examples[0].P_dc_out>0&&examples[0].P_ac_in<0&&examples[1].P_dc_out>0&&examples[1].P_ac_in>0&&examples[2].P_net===1,"controls");
 const gain=[{RL_kohm:11,dB:7.7},{RL_kohm:12.5,dB:9.8},{RL_kohm:14,dB:11.4}].map(a=>({...a,amplitude_ratio:10**(a.dB/20),inferred_abs_rd_kohm_if_differential:(a.RL_kohm+.7)/(1-10**(-a.dB/20))}));
 return{examples,checks:{cases:2000,maxClosure,maxNorm,maxNet,seed_initial:8283},reported_gain_conditional:gain,source:{reported_2022_peak_density_W_m2:.14,arithmetic_area_m2_100W:100/.14,preprint_heater_estimate_W:68e-12,preprint_heater_total_W:137e-12,preprint_heater_current_A:125e-9,preprint_bias_resistor_ohm:1e6,conditional_bias_resistor_dissipation_W:(125e-9)**2*1e6}};
}
console.log(JSON.stringify(run(),null,2));
