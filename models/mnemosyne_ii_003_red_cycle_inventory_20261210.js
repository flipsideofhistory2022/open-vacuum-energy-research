function calculate(){
 const molarMass_gmol=18.01528, area=10*0.0064;
 const water=(mmol)=>mmol/1000*molarMass_gmol;
 const cycles=[{cycle:1,current_eff_pct:19.3,roundtrip_pct:11.9,gross_mWm2:124,partial_net_mWm2:114},{cycle:3,current_eff_pct:31.3,roundtrip_pct:19.6,gross_mWm2:145,partial_net_mWm2:134}].map(x=>({...x,implied_voltage_eff_pct:100*x.roundtrip_pct/x.current_eff_pct,hydraulic_mWm2:x.gross_mWm2-x.partial_net_mWm2}));
 const flow=[{gradient:"2:1",low:52.5,high:-25.0},{gradient:"3:1",low:91.5,high:-20.7}].map(x=>({...x,change_mWm2:x.high-x.low,low_partial_W:x.low*area/1000,high_partial_W:x.high*area/1000}));
 const result={area_pair_m2:area,cycles,roundtrip_relative_increase:cycles[1].roundtrip_pct/cycles[0].roundtrip_pct-1,roundtrip_percentage_points:cycles[1].roundtrip_pct-cycles[0].roundtrip_pct,unballasted_synthetic_3cycle_water_g:water(6270),reported_plusminus_g:water(30),average_water_g_per_cycle:water(6270)/3,ballasted_seawater_or_reference_4cycle_water_g:[water(-723),water(-1350)],unballasted_seawater_or_reference_1cycle_water_g:[water(1760),water(1970)],flow};
 if(!flow.every(x=>x.low>0&&x.high<0)||!(result.unballasted_synthetic_3cycle_water_g>100))throw Error("checks");
 return result;
}
console.log(JSON.stringify(calculate(),null,2));
