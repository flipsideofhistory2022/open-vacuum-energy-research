function run(){
const cp=4180,rho=1000,flow=4e-3/60,T0=283.15,T1=308.15,C=2*flow*rho*cp,Q=C*(T1-T0),B=C*((T1-T0)-T0*Math.log(T1/T0)),P=22.7,out=[];
const say=(k,v)=>out.push(`${k}=${v}`);
say("two_stream_heat_capacity_W_K",C);say("once_through_heat_W",Q);say("heated_stream_exergy_W",B);say("optimistic_incremental_electric_fraction",P/Q);
for(const e of [.005,.01,.02,.0383]){const r=1-P/(e*Q);say(`comparator_eff_${e}_minimum_recovery`,r);say(`balanced_counterflow_pinch_K_${e}`,25*(1-r));say(`balanced_counterflow_NTU_${e}`,r/(1-r));}
for(const r of [0,.9,.95,.98,.99]){say(`recovery_${r}_external_heat_W`,Q*(1-r));say(`recovery_${r}_upper_gain_over_heat`,P/(Q*(1-r)));}
say("Dutch_pilot_area_m2",9.3);say("Dutch_pilot_late_net_W",.1*9.3);say("Dutch_pilot_initial_net_W",.25*9.3);say("late_net_loss_fraction",1-.1/.25);say("late_net_membrane_m2_per_kW",1000/.1);
let seed=19;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let i=0;i<10000;i++){const a=1+1e4*rand(),Tc=270+50*rand(),d=1+50*rand(),Th=Tc+d,q=a*d,ex=a*(d-Tc*Math.log(Th/Tc)),r=rand(),w=rand()*q,eff=.001+.2*rand(),aux=rand()*w;const lhs=w-aux-eff*q*(1-r),rhs=eff*q*(r-(1-(w-aux)/(eff*q)));if(Math.abs(lhs-rhs)>1e-8||ex<0||ex>q)throw Error("identity");const ntu=r/(1-r);if(Math.abs(ntu/(1+ntu)-r)>1e-12)throw Error("NTU");}
out.push("10000 randomized exergy, crossover, and balanced-counterflow identity checks passed.");return out.join("\n")+"\n";
}
console.log(run().trimEnd());
