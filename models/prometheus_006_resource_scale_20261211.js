"use strict";
function run(){
 const g=9.81,cp=4000,Th=298,Tc=278,eta=.2,pump=.7,head=2,B=cp*(Math.sqrt(Th)-Math.sqrt(Tc))**2,opump=2*g*head/pump,onet=eta*B-opump;
 const p=101325,x=.02,y=.00042,r=10,z=(x+r*y)/(1+r),D=(a,b)=>a*Math.log(a/b)+(1-a)*Math.log((1-a)/(1-b)),gasB=p*(D(x,z)+r*D(y,z)),gasAux=20*(1+r)/pump,gasNet=.2*gasB-gasAux;
 const rainB=1000*g*2*20/(365*86400),rainNet=.5*rainB;
 const barB=2000/86400,barNet=.5*barB;
 let checks=0;for(let d=0;d<=40;d++){const hot=278+d,b=cp*(Math.sqrt(hot)-Math.sqrt(278))**2,q=cp*(hot-Math.sqrt(hot*278));if(b<0||b>q*(1-278/hot)+1e-8)throw Error("thermal bound");checks++;}
 const targets=[1,100,1000],scale=n=>targets.map(w=>w/n);
 return {status:"conditional source-scale accounting; not measured net service",targets_W:targets,ocean:{Th_K:Th,Tc_K:Tc,cp_J_kg_K:cp,gross_fraction:eta,pump_efficiency:pump,head_m_each:head,exergy_W_per_kg_s_each:B,pump_W_per_kg_s_each:opump,net_before_other_aux_W_per_kg_s_each:onet,flow_kg_s_each_for_targets:scale(onet),net_exergy_fraction:onet/B,max_equal_head_m:eta*B*pump/(2*g),density_only_cold_head_m:1.31,density_only_cold_pump_J_kg:g*1.31/pump},co2:{x,y,r,z,exergy_J_per_m3_feed:gasB,assumed_capture_fraction:.2,assumed_pressure_drop_each_Pa:20,aux_J_per_m3_feed:gasAux,net_before_other_aux_J_per_m3_feed:gasNet,required_m3_s_feed:gasNet>0?scale(gasNet):null,max_equal_pressure_drop_Pa:.2*gasB*pump/(1+r)},rain:{annual_depth_m:2,head_m:20,exergy_W_m2:rainB,assumed_conversion_fraction:.5,net_before_other_aux_W_m2:rainNet,area_m2_for_targets:scale(rainNet)},barometric:{pressure_span_Pa:2000,period_s:86400,rectangular_loop_bound_W_m3_stroke:barB,assumed_conversion_fraction:.5,net_before_other_aux_W_m3_stroke:barNet,stroke_m3_for_targets:scale(barNet)},checks};
}
console.log(JSON.stringify(run(),null,2));
