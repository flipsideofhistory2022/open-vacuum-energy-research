// Conditional response retention and cost identity. Run node models/hephaestus_iii_008_elastocaloric_manufacturing_fatigue_20261212.js
function evaluate(){
 const k=.1,cycles=10000,tests=[{name:"stamped",initial_K:23.3,after_K:15.8},{name:"laser_cut",initial_K:22.7,after_K:16.6}];let checks=0;const check=x=>{if(!x)throw Error("check "+(checks+1));checks++},near=(a,b)=>Math.abs(a-b)<1e-12;
 const rows=tests.map(s=>{let r=s.after_K/s.initial_K,scale=1/r,crit=(1-r)/(1-k);check(r>0&&r<1);check(near(scale*r,1));check(near(scale*(1-(1-k)*crit),1));check(scale*(1-(1-k)*(crit-.01))>1);check(scale*(1-(1-k)*(crit+.01))<1);return {...s,retention:r,loss:1-r,conditional_active_inventory_ratio:scale,conditional_machining_share_tie:crit,cost_ratio_if_machining_share_half:scale*(1-(1-k)*.5)}});let duration=cycles/10;check(near(duration,1000));return {scope:"Reported thermal response endpoints; conditional equal thermal-inventory and installed-cost proxy, not heat delivered or lifetime",cycles,test_frequency_Hz:10,test_loading_duration_s:duration,claimed_machining_fee_ratio:k,rows,checks}
}
console.log(JSON.stringify(evaluate(),null,2));
