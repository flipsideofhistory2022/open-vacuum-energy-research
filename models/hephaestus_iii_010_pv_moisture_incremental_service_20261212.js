// Conditional daily service and latent-only diagnostic. Run node models/hephaestus_iii_010_pv_moisture_incremental_service_20261212.js
function evaluate(){
 const Pbare=200, gain=.15, Pcool=Pbare*(1+gain), day=5, night=24-day, pNight=.02, pDay=pNight*2.5, areaRatio=1, eta=1, aux=0;
 const Ehv=areaRatio*eta*(pDay*day+pNight*night), threshold=Ehv/day, rel=threshold/Pcool, coolingGain=(Pcool-Pbare)*day;
 let checks=0;const ck=b=>{if(!b)throw Error("check "+(checks+1));checks++},near=(a,b)=>Math.abs(a-b)<1e-10;
 const incremental=(d,A)=>Ehv-day*d-A;
 ck(near(Ehv,.63));ck(near(incremental(threshold,0),0));ck(incremental(threshold/2,0)>0);ck(incremental(threshold*2,0)<0);ck(near(rel*Pcool,threshold));ck(near(coolingGain,150));
 const standaloneArea=100/pNight;ck(near(standaloneArea*pNight,100));
 const water=[302,408].map(q=>{const rate=q*3600/2.4e6;ck(near(rate*2.4e6/3600,q));return {illustrative_latent_cooling_W_m2:q,water_kg_per_h_m2:rate,water_kg_per_5h_m2:rate*day}});
 return {scope:"Illustrative common-area duty and additive budget, using separately reported component summaries; NOT measured hybrid system performance",assumptions:{Pbare_W_m2:Pbare,Pcool_W_m2:Pcool,reported_gain_used_as_constant:gain,day_h:day,night_h:night,reported_night_density_W_m2:pNight,day_density_if_150_percent_increase:pDay,areaRatio,eta,aux},hydrovoltaic_Wh_per_m2_day:Ehv,PV_cooling_gain_Wh_per_m2_day:coolingGain,ratio_hv_to_cooling_gain:Ehv/coolingGain,daytime_PV_penalty_tie_W_m2:threshold,daytime_relative_cooled_PV_penalty_tie:rel,ideal_standalone_area_at_night_density_m2:standaloneArea,water,checks}
}
console.log(JSON.stringify(evaluate(),null,2));
