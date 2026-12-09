/* DAEDALUS-010: node models/daedalus_010_rain_plug_flow_20261209.js */
function run(){
 const log=[],f=x=>x.toPrecision(9),out=(...x)=>log.push(x.join(" "));
 const g=9.81,H=5,h=.32,gap=.05,flow=4.8,P=.00044,eta=P/(g*h*flow/3600),A=100,N=Math.floor((H+gap)/(h+gap)),bank=21,Q=bank*flow;
 const energyPerL=N*P/flow,hydroPerL=.5*g*H/3600;
 out("measured_nominal_efficiency",f(eta),"stages",N,"active_head_m",f(N*h),"head_used_with_gaps_m",f(N*h+(N-1)*gap),"gross_Wh_per_L",f(energyPerL),"half_eff_hydro_Wh_per_L",f(hydroPerL));
 for(const rain of [.2,1,10,30]){
   const v=A*rain,lanes=Math.ceil(v/flow),p=v*energyPerL;
   out("rain_mm_h",rain,"roof_flow_L_h",f(v),"lanes_for_full_flow",lanes,"tube_count",lanes*N,"gross_W",f(p),"ideal_hydro_W",f(v*g*H/3600),"hydro_half_W",f(v*hydroPerL));
 }
 const directRain=10*Math.PI*.001**2;
 out("tube_bore_area_m2",f(Math.PI*.001**2),"10mm_h_direct_capture_L_h",f(directRain),"lab_to_direct_flow_ratio",f(flow/directRain),"required_catchment_m2_per_lane",f(flow/10));
 function storm(C,b=bank,rain=10){
  const Qin=rain*A,rate=b*flow,excess=Math.max(0,Qin-rate),store=Math.min(C,excess),overflow=excess-store,during=Math.min(Qin,rate),after=Math.min(store,9*rate),end=store-after,harvest=during+after;
  return {harvest,end,overflow,E:harvest*energyPerL,peak:rate*energyPerL,Qin,store};
 }
 for(const C of [0,50,100,500,900,1000]){let x=storm(C);out("storage_L",C,"harvest_L",f(x.harvest),"overflow_L",f(x.overflow),"end_L",f(x.end),"energy_Wh",f(x.E),"mean_W_over_10h",f(x.E/10),"bank_W",f(x.peak));}
 out("annual_rain_1000mm_L",100000,"annual_gross_kWh",f(100000*energyPerL/1000),"annual_half_hydro_kWh",f(100000*hydroPerL/1000),"annual_mean_mW",f(100000*energyPerL/8760*1000),"continuous_1W_annual_catchment_m2",f(8760/(1000*energyPerL)));
 let seed=37,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0;
 for(let j=0;j<10000;j++){const C=2000*rand(),b=1+Math.floor(300*rand()),r=50*rand(),z=storm(C,b,r);err=Math.max(err,Math.abs(z.Qin-z.harvest-z.overflow-z.end));if(z.E>z.harvest*g*H/3600+1e-12||z.end<0||z.overflow<0)throw Error("ledger");}
 out("random_mass_energy_checks",10000,"max_mass_residual_L",f(err));
 return log.join("\n")+"\n";
}
process.stdout.write(run());
