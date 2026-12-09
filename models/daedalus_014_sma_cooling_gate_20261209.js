/* DAEDALUS-014: node models/daedalus_014_sma_cooling_gate_20261209.js */
function run(){
 const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9);
 const P=3.9,rpm=15.7,Qrev=2553,m=.00251*144,T=85.4+273.15,Tc=46+273.15,rho=1.2,v=6.3,A=2*Math.PI*.055**2,gen=.8,fan=.5;
 const work=P*60/rpm,Q=Qrev*rpm/60;
 log("shaft_W",P,"J_per_rev",f(work),"DSC_proxy_heat_W",f(Q),"proxy_eta_pct",f(100*P/Q),"actuator_mass_kg",f(m),"proxy_Carnot_pct_using_air_exit",f(100*(1-Tc/T)));
 log("fan_area_m2",f(A),"uniform_open_jet_m3_s",f(A*v),"jet_kinetic_W",f(.5*rho*A*v**3),"illustrative_fan_input_W",f(.5*rho*A*v**3/fan),"generator_W",f(gen*P));
 for(const frac of [.1,.25,.5,.75,1]){
   const F=.5*rho*A*frac*v**3/fan,net=gen*P-F;
   log("effective_jet_area_fraction",frac,"fan_W",f(F),"net_W_before_other",f(net),"max_other_aux_W",f(Math.max(0,net)));
 }
 log("break_even_total_fan_current_A_at_12V",f(gen*P/12),"break_even_each_fan_current_A",f(gen*P/24),"uniform_jet_area_fraction_ceiling",f(gen*P*fan/(.5*rho*A*v**3)),"uniform_jet_v_ceiling_m_s",f((gen*P*fan/(.5*rho*A))**(1/3)));
 for(const n of [1e5,1e6,1e7]){
  const h=n*60/rpm/3600,kg=m;log("cycles",n,"hours",f(h),"gross_shaft_kWh",f(P*h/1000),"max_gen_kWh",f(gen*P*h/1000),"max_gen_kWh_per_kg_actuator",f(gen*P*h/1000/kg));
 }
 let seed=13,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
 for(let i=0;i<10000;i++){const a=.001+.1*rand(),r=.8+.5*rand(),g=.1+.9*rand(),e=.1+.9*rand(),p=.01+20*rand(),u=10*rand(),crit=(g*p*e/(.5*r*a))**(1/3);if((g*p-.5*r*a*u**3/e>0)!==(u<crit))throw Error("threshold");}
 log("random_break_even_checks",10000);
 return out.join("\n")+"\n";
}
process.stdout.write(run());
