"use strict";
function run(){
 const rho=1.225,A=100,c=0.35,eta=0.9,b=0.10,aux=100;
 const rows=[];
 for(const v of [4,6,8,10,12]){
 const wind=.5*rho*A*v**3, baseline=c*wind;
 const capture=.5;
 const escape_min=(baseline+b*capture*wind+aux)/(eta*capture*wind);
 rows.push({v_m_s:v,wind_W:wind,reference_net_W:baseline,assumed_capture_fraction:capture,escape_min_to_beat_reference:escape_min,net_at_escape_0_8_W:(eta*.8-b)*capture*wind-aux,net_at_escape_0_95_W:(eta*.95-b)*capture*wind-aux});
 }
 let checks=0;
 for(let i=0;i<=100;i++){const f=i/100; const w=31360,p=.5*w;const net=(eta*f-b)*p-aux; if(net>p||Math.abs(net-((eta*f*p)-(b*p+aux)))>1e-8)throw Error("ledger");checks++;}
 return {assumptions:{rho_kg_m3:rho,area_m2:A,reference_net_fraction:c,charge_collection_efficiency:eta,charge_supply_fraction_of_precursor_power:b,fixed_aux_W:aux},rows,checks,status:"hypothetical upper-level budget; no measured EWICON parameters"};
}
console.log(JSON.stringify(run(),null,2));
