// Published aggregates, not raw instrument data. Giacalone et al., DOI 10.1016/j.memsci.2019.117522, Eq9/10 and Fig5 text.
const area=50*.1*.44,q=.23*60/1000;
const rows=[["B",.9,93,.008,78],["D",1.5,110,.011,84.5]].map(([test,pd,stc,ex,temp])=>{
const p=pd*area,h=stc*q*1000,eff=p/h;
return {test,area_m2:area,flow_m3h:q,gross_peak_proxy_W:p,heater_proxy_W:h,gross_heat_ratio_pct:100*eff,reported_exergy_pct:100*ex,implied_carnot:eff/ex,implied_hot_C:298.15/(1-eff/ex)-273.15,exergy_if_100C_hot_pct:100*eff/(1-298.15/373.15),exergy_if_reboiler_hot_pct:100*eff/(1-298.15/(temp+273.15)),heater_to_gross:h/p,gross_55h_Wh:p*55,heater_55h_kWh:h*55/1000,heater_only_balance_W:p-h};
});
console.log(JSON.stringify(rows,null,2));
