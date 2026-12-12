// Conditional hydraulic replication diagnostic; no physical calibration. Run node models/hephaestus_iii_005_concentration_flow_hydraulic_gate_20261212.js
function evaluate(){
const A=.0003,Q=7.5e-6/60,L=.03,w=.01,h=.0004,mu=.001,eta=.6,target=100,cap=1,base=.411;
let checks=0;const check=b=>{if(!b)throw Error("check "+(checks+1));checks++},near=(x,y)=>Math.abs(x-y)<1e-9*Math.max(1,Math.abs(x),Math.abs(y));
const R=12*mu*L/(w*h**3);
function row(name,t,pden){const q=Q*.9/t,p=pden*A,n=target/p,dp=R*q,pump=2*q*dp/eta,flow=n*q,capdp=cap*eta/(2*flow),breakeven=p*eta/(2*q);check(near(n*p,target));check(near(2*flow*capdp/eta,cap));check(near(2*q*breakeven/eta,p));check(near(pump*n,2*flow*dp/eta));return {name,retention_s:t,reported_gross_W_m2:pden,implied_cell_W:p,parallel_cell_equivalents:n,active_area_m2:n*A,flow_each_m3_h:flow*3600,break_even_equal_pressure_drop_Pa:breakeven,one_W_cap_equal_pressure_drop_Pa:capdp,ideal_slit_pressure_drop_Pa:dp,ideal_slit_pumping_W_at_100W_gross:pump*n,conditional_net_W_m2_before_other_losses:pden-pump/A,conditional_gross_Wh_per_combined_m3:p/(2*q*3600)}}
const ref=row("reference load sweep",.9,base),rows=[[.5,.435],[.9,.422],[2,.366]].map(([t,p])=>row("HRT study",t,p));
check(near(ref.ideal_slit_pressure_drop_Pa,70.3125));check(rows[0].conditional_net_W_m2_before_other_losses<rows[1].conditional_net_W_m2_before_other_losses);check(rows[2].conditional_net_W_m2_before_other_losses>rows[1].conditional_net_W_m2_before_other_losses);
const volume=w*L*h,hrt=volume/Q;check(near(hrt,.96));return {scope:"Reported gross output plus conditional replication/slit hydraulic diagnostic, not measured pressure drop or installed design",assumptions:{A_m2:A,Q_each_m3_s:Q,L_m:L,w_m:w,h_m:h,mu_Pa_s:mu,eta,cap_W:cap,target_W:target,nominal_HRT_from_geometry_s:hrt},ref,rows,checks}
}
console.log(JSON.stringify(evaluate(),null,2));
