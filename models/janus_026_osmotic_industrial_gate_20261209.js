function run(){
const P=110000,g=9.80665,eta=.7,br=10000*1000/86400,fw=9000*1000/86400,m=br+fw,out=[];
out.push(`planned P_W=${P} brine_kg_s=${br} wastewater_kg_s=${fw} total_kg_s=${m}`);
out.push(`full_day_kWh=${P*24/1000} kWh_per_total_t=${P*24/1000/19000} kWh_per_brine_t=${P*24/1000/10000} kWh_per_wastewater_t=${P*24/1000/9000}`);
out.push(`target_capacity_factor=${880000/(110*8760)} target_average_kW=${880000/8760}`);
for(const [name,f] of [["both",m],["brine",br],["wastewater",fw]])out.push(`${name} additional_head_break_even_m=${eta*P/(g*f)}`);
for(const H of [0,5,10,20,30,40]){const aux=m*g*H/eta;out.push(`both_head_m=${H} incremental_pump_kW=${aux/1000} remaining_kW=${(P-aux)/1000} remaining_fraction=${1-aux/P}`)}
for(const e of [.05,.1,.15,.2])out.push(`added_processing_kWh_per_t=${e} added_kW=${19000*e/24} remaining_kW=${110-19000*e/24}`);
let seed=2626;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const p=100+1e6*rnd(),a=1+300*rnd(),b=1+300*rnd(),e=.2+.8*rnd(),h=100*rnd(),limit=p*e/(g*(a+b)),net=p-g*(a+b)*h/e;if(Math.abs(net-(limit-h)*g*(a+b)/e)>1e-8)throw Error("ledger");if((net>0)!==(h<limit))throw Error("gate")}
out.push("10000 randomized incremental hydraulic ledger checks passed.");return out.join("\n")+"\n"}
console.log(run().trimEnd());
