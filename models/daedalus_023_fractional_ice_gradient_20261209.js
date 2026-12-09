/* DAEDALUS-023: node models/daedalus_023_fractional_ice_gradient_20261209.js */
function run(){
 const o=[],log=(...a)=>o.push(a.join(" ")),f=x=>x.toPrecision(9),R=8.314462618,T=278.15,M=.05844,c0=35/M,L=333500,g=9.80665;
 // Ideal dilute electrolyte, concentrations mol/m3, volume additive, complete dissociation.
 function B(parts){let V=parts.reduce((s,p)=>s+p[0],0),salt=parts.reduce((s,p)=>s+p[0]*p[1],0),c=salt/V;return 2*R*T*parts.reduce((s,[v,x])=>s+(x===0?0:v*x*Math.log(x/c)),0);}
 function batch(f,r){return [[f,c0*r],[1-f,c0*(1-f*r)/(1-f)]];}
 for(let frac of [.05,.2,.5])for(let r of [0,.1,.4,.8]){let b=B(batch(frac,r)),ice=frac*1000,latent=ice*L;log("frozen_volume_fraction",frac,"melt_concentration_ratio",r,"ideal_mix_kWh_per_m3_feed",f(b/3.6e6),"Wh_per_kg_ice",f(b/ice/3600),"latent_fraction_pct",f(100*b/latent),"half_recovery_Wh_per_kg_ice",f(b/ice/7200),"half_recovery_max_lift_m_all_feed_at_70pct_pump",f(.5*b*.7/(1000*g)));}
 // First 5% r=.4 anchored to published reduction; next 15% ratio assumed, compare blending ice streams.
 for(let r2 of [.5,.7,1,1.3]){
 let p=[[.05,.4*c0],[.15,r2*c0],[.8,c0*(1-.05*.4-.15*r2)/.8]],merged=[[.2,c0*(.05*.4+.15*r2)/.2],p[2]],a=B(p),b=B(merged);
 log("second_fraction_assumed_ratio",r2,"separate_Wh_m3_feed",f(a/3600),"pooled_Wh_m3_feed",f(b/3600),"increment_Wh_m3_feed",f((a-b)/3600),"half_recovery_extra_lift_m_for_200kg_ice",f(.5*(a-b)*.7/(200*g)));
 }
 let seed=523,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),max=0;
 for(let i=0;i<10000;i++){let v1=.01+.4*rand(),v2=.01+.4*rand(),v3=1-v1-v2,x1=c0*rand(),x2=c0*rand(),x3=(c0-v1*x1-v2*x2)/v3,parts=[[v1,x1],[v2,x2],[v3,x3]],mix=[[v1+v2,(v1*x1+v2*x2)/(v1+v2)],[v3,x3]],a=B(parts),b=B(mix),d=B(parts.slice(0,2));max=Math.max(max,Math.abs(a-b-d));if(a< -1e-7||a-b< -1e-7)throw Error("convexity");}
 log("random_partition_checks",10000,"max_J_per_m3_residual",f(max));
 return o.join("\n")+"\n";
}
process.stdout.write(run());
