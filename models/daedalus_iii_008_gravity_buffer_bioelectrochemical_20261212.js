// DAEDALUS-III-008; node models/daedalus_iii_008_gravity_buffer_bioelectrochemical_20261212.js
function run(){
 const T=7*24*60,dt=1,day=1.89,night=.76,days=5;
 const feed=Array.from({length:T},(_,i)=>Math.floor(i/1440)<days?(i%1440<420?day:night):0);
 const sum=feed.reduce((a,b)=>a+b,0),qbar=sum/T;
 let C=0,lo=0,hi=0,imax=0,imin=0;
 for(let i=0;i<T;i++){C+=(feed[i]-qbar)*dt;if(C>hi){hi=C;imax=i+1}if(C<lo){lo=C;imin=i+1}}
 const buffer=hi-lo;
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 assert(Math.abs(C)<1e-8,"periodic inventory");
 let v=-lo,min=v,max=v;
 for(const q of feed){v+=(q-qbar)*dt;min=Math.min(min,v);max=Math.max(max,v)}
 assert(min>=-1e-8&&Math.abs(max-buffer)<1e-8&&Math.abs(v+lo)<1e-8,"buffer replay");
 const gross=100,aux=1,rho=1000,g=9.81,pumpEta=.6;
 const yieldCases=[18,37].map(y=>{
  const flow=gross/y,cap=aux/flow,head=3600*pumpEta*cap/(rho*g);
  return {yield_Wh_m3:y,flow_m3_h:flow,flow_m3_day:flow*24,aux_cap_Wh_m3:cap,max_added_pumped_head_m_if_all_aux_for_pump:head,nominal_buffer_m3:buffer/1000*(flow/(qbar*60/1000)),conditional_total_treatment_draw_W_at_130Wh_m3:130*flow}
 });
 const eventV=1.89*60*9/1000,event={duration_h:9,volume_m3:eventV,gross_Wh:11.4,pump_Wh:401,gross_Wh_m3:11.4/eventV,pump_Wh_m3:401/eventV,gross_minus_pump_Wh:11.4-401,pump_recovery_fraction:11.4/401,minimum_pump_cost_reduction_for_positive_ignoring_other:1-11.4/401,minimum_pump_cost_reduction_for_1pct_gross_cap:1-.01*11.4/401};
 const mean=.46,rep=gross/mean,replication={mean_W_per_pilot:mean,ideal_identical_pilots:rep,active_liquid_m3:.85*rep,total_liquid_m3:1.4*rep,anode_area_m2:11*rep,cathode_gross_area_m2:20*rep};
 const K=qbar,F=q=>q/(K+q),base=feed.reduce((a,b)=>a+F(b),0)/T,ideal=F(qbar),r=K*base/(qbar*(1-base));
 assert(ideal>=base&&Math.abs(F(r*qbar)-base)<1e-12,"concave threshold");
 assert(Math.abs(feed.reduce((a,b)=>a+b,0)/T-qbar)<1e-12,"linear tie");
 const convex=feed.reduce((a,b)=>a+b*b,0)/T;
 assert(convex>=qbar*qbar,"convex control");
 return{schedule:{duration_min:T,day_flow_L_min:day,night_flow_L_min:night,weekday_day_h:7,weekday_night_h:17,days,volume_L:sum,mean_L_min:qbar,buffer_min_working_L:buffer,initial_L:-lo,max_at_min:imax,min_at_min:imin,closure_L:C,replay_min_L:min,replay_max_L:max},yieldCases,event,replication,conditional_saturation_example:{K_L_min:K,raw_normalized_mean:base,ideal_uniform_normalized:ideal,relative_gain:ideal/base-1,retained_resource_fraction_break_even:r,maximum_loss_fraction:1-r,convex_mean:convex,uniform_squared:qbar*qbar}};
}
console.log(JSON.stringify(run(),null,2));
