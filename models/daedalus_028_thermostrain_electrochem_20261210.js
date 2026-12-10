/* DAEDALUS-028: node models/daedalus_028_thermostrain_electrochem_20261210.js */
function run(){
const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9),E=25e9,beta=.11/1e9,area=1e-4,t=.5e-6,Ke=2*E*area*t,gamma=2*beta*E,epsT=20e-6*25;
function calc(Ka,Ke,gamma,C,eps,freq,Ri,RL){
 let w=2*Math.PI*freq,K=Ka+Ke,Krel=K-gamma*gamma*C,Ceff=C*K/Krel,V=gamma*Ka*eps/K,R=Ri+RL,z=w*R*Ceff,qa=Ceff*V/(1+z*z),P=RL*(w*qa)**2*(1+z*z)/2,Pi=Ri*(w*qa)**2*(1+z*z)/2;
 let wm=0,we=0,wi=0,N=512;
 for(let j=0;j<N;j++){let th=2*Math.PI*(j+.5)/N,xt=eps*Math.cos(th),q=qa*(Math.cos(th)+z*Math.sin(th)),x=(Ka*xt+gamma*q)/K,qd=w*qa*(-Math.sin(th)+z*Math.cos(th)),xd=-w*eps*Math.sin(th);wm+=Ka*(xt-x)*xd/N;we+=RL*qd*qd/N;wi+=Ri*qd*qd/N;}
 let Pdamper=w*(Ka*eps)**2/(4*K),Psoft=w*(Ka*eps)**2/(4*Krel);
 return{Ceff,V,RL,P,Pi,wm,we,wi,Pdamper,Psoft,qamp:qa*Math.sqrt(1+z*z),ratio:P/Pdamper,softRatio:P/Psoft,err:Math.max(Math.abs(wm-P-Pi),Math.abs(we-P),Math.abs(wi-Pi))};
}
log("electrode_area_m2_each",area,"assumed_thickness_m",t,"reported_modulus_Pa",E,"reported_stress_voltage_mid_V_per_Pa",beta,"conditional_gamma_V_per_strain",gamma,"bare_stiffness_J_per_strain_squared",Ke,"assumed_thermal_free_strain_amplitude",epsT);
for(let kap of [.1,.5,.9])for(let r of [.25,1,4]){
 let Ka=r*Ke,C=kap*Ke/(gamma*gamma),K=Ka+Ke,Ceff=C/(1-gamma*gamma*C/K),freq=1/3600,w=2*Math.PI*freq,X=1/(w*Ceff),z=calc(Ka,Ke,gamma,C,epsT,freq,0,X);
 log("coupling_fraction",kap,"actuator_stiffness_ratio",r,"chemical_C_F",f(C),"effective_C_F",f(Ceff),"drive_voltage_mV",f(z.V*1000),"ideal_hourly_load_ohm",f(z.RL),"charge_amplitude_uC",f(z.qamp*1e6),"power_nW",f(z.P*1e9),"work_nJ_cycle",f(z.P/freq*1e9),"ratio_bare_damper",f(z.ratio),"ratio_softened_damper",f(z.softRatio));
}
let Ka=Ke,C=.5*Ke/(gamma*gamma),Ceff=C/(1-gamma*gamma*C/(Ka+Ke));
for(let freq of [1/86400,1/3600,.3])for(let riRatio of [0,.1,1,10]){
 let X=1/(2*Math.PI*freq*Ceff),Ri=riRatio*X,RL=Math.hypot(Ri,X),z=calc(Ka,Ke,gamma,C,epsT,freq,Ri,RL);
 log("frequency_Hz",f(freq),"Ri_over_reactance",riRatio,"load_ohm",f(RL),"power_nW",f(z.P*1e9),"cycle_work_nJ",f(z.P/freq*1e9),"mechanical_input_nW",f(z.wm*1e9),"load_fraction",f(z.P/(z.P+z.Pi)),"min_hot_heat_nJ_at_350_300K",f(z.wm/freq*1e9/(1-300/350)));
}
let seed=71,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0,rel=0;
for(let i=0;i<10000;i++){let Ka=.1+10*rand(),Ke=.1+10*rand(),g=.1+10*rand(),kap=.001+.998*rand(),C=kap*Ke/(g*g),eps=.0001+.002*rand(),freq=10**(-5+6*rand()),Ri=.1+100*rand(),RL=.1+100*rand(),z=calc(Ka,Ke,g,C,eps,freq,Ri,RL);err=Math.max(err,z.err);rel=Math.max(rel,z.err/Math.max(z.P+z.Pi,1e-20));if(z.P<0||z.Pi<0||z.err>1e-8)throw Error("ledger");let ce=C/(1-g*g*C/(Ka+Ke)),X=1/(2*Math.PI*freq*ce),opt=calc(Ka,Ke,g,C,eps,freq,0,X);if(Math.abs(opt.softRatio-kap*Ke/(Ka+Ke))>1e-10)throw Error("comparator");}
log("random_ledger_checks",10000,"max_absolute_W_residual",f(err),"max_relative_residual",f(rel));
return out.join("\n")+"\n";
}
process.stdout.write(run());
