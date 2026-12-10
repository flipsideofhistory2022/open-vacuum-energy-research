function calculate(){
 const c=2.4,f=3.3,V=6,cap1=[3.7,.11],cap6=[3.3,.27],supplyEff=.825;
 const result={SEC_kWh_per_m3:{constant:c,flexible:f,difference:f-c,relative_increase:f/c-1,reported_plusminus:[.12,.17],batch_counts:[8,15]},equal_volume_illustration:{volume_m3:V,constant_kWh:c*V,flexible_kWh:f*V,extra_kWh:(f-c)*V,extra_MJ:(f-c)*V*3.6},calculated_battery_capacity:{single_day_kWh:cap1,single_day_reduction:1-cap1[1]/cap1[0],six_day_mean_kWh:cap6,six_day_reduction:1-cap6[1]/cap6[0]},direct_solar_use:{single_day:[.40,.75],six_day_approx:[.40,.77]},conditional_power_ratio_at_equal_volume_and_33pct_less_time:f/c/.67,dc_supply:{efficiency:supplyEff,upstream_per_terminal_kWh:1/supplyEff,loss_per_terminal_kWh:1/supplyEff-1},dataset:{files:7,listed_total_MB:62.2,listed_smallest_file_MB:1.6,logged_interval_s:1,flexible_days:6,conventional_days:1}};
 if(Math.abs(result.equal_volume_illustration.extra_kWh-5.4)>1e-12||result.calculated_battery_capacity.six_day_reduction<.9)throw Error("arithmetic check");
 return result;
}
console.log(JSON.stringify(calculate(),null,2));
