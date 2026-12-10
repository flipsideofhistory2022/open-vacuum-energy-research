function run(){
const T=86400,step=600,N=T/step,event=135e-6,clock=21e-9,standby=342e-9,cap=.5*100e-6*(2.2**2-1),soil=131.057399e-9;
let out=[];const demand=b=>N*event+b*T;
for(const b of [clock,standby]){
const E=demand(b),avg=E/T,black=12*3600*b+72*event;
out.push(JSON.stringify({standby_nW:b*1e9,events:N,demand_mJ:E*1e3,mean_nW:avg*1e9,dark12h_mJ:black*1e3,cap_window_mJ:cap*1e3,dark_to_cap_ratio:black/cap,ideal_mF_2p2_1:2*black/(2.2**2-1)*1000,soil_assumed_daily_mJ:soil*T*1e3,soil_balance_mJ:(soil*T-E)*1e3}));
for(const [lux,p,sec,energy] of [[2,436e-9,614.418022,267.68e-6],[5,702e-9,355.556065,249.578e-6],[10,1374e-9,170.100326,233.778e-6],[20,2758e-9,80.592077,222.256e-6]])for(const eta of [1,.8]){
out.push(JSON.stringify({lux,standby_nW:b*1e9,eta,charging_mean_nW:p*1e9,charging_integral_error_percent:100*(p*sec-energy)/energy,observed_cap_charge_ratio:cap/energy,minimum_lit_hours:E/(eta*p*3600),possible_by_energy_in_24h:E<=eta*p*T,max_scheduled_events_if_12h_light:eta*p*43200<b*T?null:Math.floor((eta*p*43200-b*T)/event)}));
}}
let seed=3131;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const p=1e-9+1e-5*rnd(),b=1e-7*rnd(),e=1e-3*rnd(),n=1+Math.floor(100*rnd()),eta=.1+.9*rnd(),l=T*rnd(),E=n*e+b*T;const h=E/(eta*p);if((eta*p*l>=E)!==(l>=h))throw Error("ledger");const C=2*E/(2.2**2-1);if(Math.abs(.5*C*(2.2**2-1)-E)>1e-12)throw Error("cap")}
out.push("10000 deterministic-seed energy gate and capacitor identity checks passed.");return out.join("\n")+"\n"}
console.log(run().trimEnd());
