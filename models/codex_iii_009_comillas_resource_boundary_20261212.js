function verify(a){
 let checks=0,maxError=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)},near=(x,y)=>{maxError=Math.max(maxError,Math.abs(x-y));ck(Math.abs(x-y)<1e-10,"archive mismatch")};
 const area=20.125,uf=460;near(area,a.area_m2);near(uf,a.UF_Wh_m3);
 const rows=[[250,3.04],[500,1.66],[1000,.90]].map(([flow,y],i)=>{const q=flow/1000,g=y*area*q,c=uf*q,z=a.rows[i];for(const [x,v] of [[y*area,z.gross_Wh_per_m3_LC],[g,z.gross_W],[c,z.UF_W_if_fully_incremental],[g/c,z.gross_fraction_UF],[uf-y*area,z.deficit_Wh_m3_before_RED_aux]])near(x,v);
 // Conditional linear replication: same source chemistry/area-specific performance, NOT actual scalability.
 const scale=100/g;
 return {flow_L_h:flow,gross_W:g,UF_if_fully_incremental_W:c,net_before_RED_aux_if_full_UF_W:g-c,UF_attribution_max_for_positive_before_other_aux:g/c,conditional_100W_scale:scale,conditional_area_m2:area*scale,conditional_LC_m3_h:q*scale,conditional_UF_W: c*scale,UF_attribution_max_for_1W_total_aux_if_zero_other:1/(c*scale)};
 });
 const h=500/3.6e6*50000+600/3.6e6*40000,lo=area*.65,hi=area*.82;
 near(h,a.phase.hydraulic_W);near(lo,a.phase.gross_W_range[0]);near(hi,a.phase.gross_W_range[1]);near(h/hi,a.phase.required_common_efficiency_if_no_other_aux[0]);near(h/lo,a.phase.required_common_efficiency_if_no_other_aux[1]);near(lo-h/.75,a.phase.conditional_net_W_at_75pct[0]);near(hi-h/.75,a.phase.conditional_net_W_at_75pct[1]);near(hi-h,a.phase.best_case_other_aux_budget_W);
 near(.74*area*12,a.twelve_hour_gross_Wh_from_reported_mean);
 const scale=100/hi,hydraulic100=h*scale,headFraction=1/hydraulic100,requiredAvoidance=1-headFraction;
 ck(hydraulic100>1,"1W impossible under matched representative linear scale");
 // Construct exactly same means but different covariance with two equal periods. Units L/h, bar.
 const pump=(pairs)=>pairs.reduce((s,[q,p])=>s+q*p/36,0)/pairs.length;
 const positive=pump([[400,.4],[600,.6]]),negative=pump([[400,.6],[600,.4]]),meanProduct=500*.5/36;
 near((positive+negative)/2,meanProduct);ck(negative<meanProduct&&meanProduct<positive,"covariance control");
 // Independent cross-check of rounded indexed Figure 5 annotations, NOT image verified.
 const fig500={density_label:.84,yield_label:1.66,flow_L_h:500,density_from_yield:.83,rounded_density_interval:[.835,.845],rounded_yield_implied_density_interval:[1.655*.5,1.665*.5]};
 ck(fig500.rounded_yield_implied_density_interval[1]<fig500.rounded_density_interval[0],"conditional rounded inconsistency");
 return {status:"PASS_SCOPED",checks,max_archive_identity_error:maxError,rows,phase:{nominal_hydraulic_W:h,gross_W:[lo,hi],net_at_75pct_W:[lo-h/.75,hi-h/.75],conditional_100W_scale:scale,conditional_hydraulic_W_at_100W:hydraulic100,max_fraction_of_hydraulic_power_purchasable_with_1W_at_ideal_efficiency:headFraction,min_fraction_external_hydraulic_or_avoided_head:requiredAvoidance},covariance_control:{positive_W:positive,negative_W:negative,product_of_means_W:meanProduct},provisional_figure_label_check:fig500,physical_status:"HOLD",scope:"independent reported-summary arithmetic; 100W conditional linear scaling not a site forecast, separate phases never combined"};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2))}
