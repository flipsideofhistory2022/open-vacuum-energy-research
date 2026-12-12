// DAEDALUS-III-014; node models/daedalus_iii_014_hydration_charge_throughput_20261212.js
function run(){
 const R=8.314462618,F=96485.33212,M=.01801528,T=298.15,pSat=3169,Rv=R/M,hi=.8,lo=.3,X=R*T*Math.log(hi/lo),exergyWhkg=X/M/3600,qAhkg=.0093,qCkg=qAhkg*3600,epmol=qCkg*M/F,v=.6,y=qAhkg*v,target=100,aux=1,eta=.6,rhoSat=pSat/(Rv*T),deltaRho=rhoSat*(hi-lo);
 const m=target/y,flow=m/3600/deltaRho,dp=aux*eta/flow,idealM=target/exergyWhkg;
 const finiteJm3=pSat*(hi*Math.log(hi/lo)-hi+lo),finiteWhkg=finiteJm3/deltaRho/3600;
 const sample={qAhkg,qCkg,electron_mol_per_water_mol:epmol,water_mol_per_electron_mol:1/epmol,assumed_loaded_V:v,conditional_Whkg:y,water_kg_h:m,water_only_inlet_exergy_Whkg:exergyWhkg,conditional_fraction_inlet:y/exergyWhkg,ideal_minimum_water_kg_h:idealM,conditional_airflow_m3_s:flow,conditional_dp_Pa:dp,break_even_dp_Pa:target*eta/flow,finite_air_J_m3:finiteJm3,finite_air_Whkg:finiteWhkg,finite_ideal_dp_cap_Pa:aux/target*eta*finiteJm3};
 const li={peak_W_m2:.16,load_ohm:30000,device_area_m2:.0001,device_peak_W:.000016,conditional_loaded_V:Math.sqrt(.000016*30000),conditional_loaded_A:Math.sqrt(.000016/30000),peak_area_m2:target/.16,peak_device_equivalent:target/.000016};
 const cases=[.01,.1,1,10].map(p=>({added_pressure_Pa:p,required_Whkg_for_positive_net:p/(eta*deltaRho*3600),required_Whkg_for_1W_cap:target/aux*p/(eta*deltaRho*3600)}));
 let seed=17671,maxClosure=0,maxFiniteResidual=0;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed+.5)/4294967296};
 for(let i=0;i<1000;i++){let h=.4+.6*rand(),l=.05+.3*rand(),n=2+Math.floor(10*rand()),a=Array.from({length:n-1},()=>Math.log(l)+rand()*Math.log(h/l)).sort((x,y)=>y-x);a=[Math.log(h),...a,Math.log(l)];let sum=0;for(let j=0;j<n;j++)sum+=R*T*(a[j]-a[j+1]);let ex=R*T*Math.log(h/l);maxClosure=Math.max(maxClosure,Math.abs(sum-ex));if(Math.abs(sum-ex)>1e-9)throw Error("staging ledger");
 let f=pSat*(h*Math.log(h/l)-h+l),s=0;for(let j=0;j<n;j++){let x=Math.exp(a[j]),z=Math.exp(a[j+1]);s+=pSat*(x*Math.log(x/l)-x-z*Math.log(z/l)+z)}maxFiniteResidual=Math.max(maxFiniteResidual,Math.abs(f-s));if(Math.abs(f-s)>1e-8||f>pSat*(h-l)*Math.log(h/l)+1e-9)throw Error("finite ledger")}
 if(Math.abs(flow*dp/eta-aux)>1e-10||Math.abs(m*y-target)>1e-10||Math.abs(li.conditional_loaded_V*li.conditional_loaded_A-li.device_peak_W)>1e-14)throw Error("inverse");
 return{T,hi,lo,pSat,rhoSat,deltaRho,sample,li,cases,checks:{random_stages:1000,maxClosure_J_mol:maxClosure,maxFiniteResidual_J_m3:maxFiniteResidual,seed_initial:17671}};
}
console.log(JSON.stringify(run(),null,2));
