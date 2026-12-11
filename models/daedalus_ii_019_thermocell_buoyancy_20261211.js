function run(){
 const rho=1000,cp=4180,beta=.00025,g=9.81,H=.5,D=20,mu=.001,L=2,rad=.00125,C=rho*cp,R=8*mu*L/(Math.PI*rad**4),B=rho*g*beta*H*D,q0=B/R,Ucrit=C*q0,qTarget=.6e-6/60;
 function model(U){let q=Math.max(q0-U/C,0),eps=q>0?U/(U+C*q):null;return {UA_W_K:U,flow_mL_min:q*6e7,epsilon:eps,sensible_heat_W:q>0?C*q*D*(1-eps):0,hydraulic_dissipation_W:R*q*q}}
 const cases=[0,.5,.9,1,1.1].map(x=>model(x*Ucrit)),allow=Ucrit-C*qTarget,requiredR=B*.1/qTarget;
 const assist=[0,.9].map(eps=>({eps,required_pump_head_Pa:Math.max(0,R*qTarget-B*(1-eps)),minimum_hydraulic_pump_W:qTarget*Math.max(0,R*qTarget-B*(1-eps)),sensible_heat_W:C*qTarget*D*(1-eps)}));
 let seed=883,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),err=0,heatErr=0,mon=0;for(let i=0;i<1000;i++){const B=.1+100*rand(),R=.1+100*rand(),C=.1+100*rand(),D=.1+100*rand(),q0=B/R,x=1.5*rand(),U=x*C*q0,q=Math.max(q0-U/C,0);if(q>0){const ep=U/(U+C*q);err=Math.max(err,Math.abs(R*q-B*(1-ep)));heatErr=Math.max(heatErr,Math.abs(C*q*D*(1-ep)-C*D*q*q/q0));mon=Math.max(mon,q-q0)}}
 if(err>1e-10||heatErr>1e-8||mon>1e-12)throw Error("ledger");
 return{assumptions:{rho,cp,beta,g,H,D,mu,L,rad,R,B,warning:"illustrative water-like single-phase loop; total hydraulic R ideal tube only, not a measured thermocell"},q0_mL_min:q0*6e7,critical_UA_W_K:Ucrit,target_mL_min:qTarget*6e7,maximum_UA_for_target_W_K:allow,maximum_recuperation_at_target:1-qTarget/q0,required_R_for_target_90pct_Pa_s_m3:requiredR,required_R_ratio:requiredR/R,cases,assist,reported_1987:{power_W_m2:2.6,eta:6.7e-5,heat_flux_inferred_W_m2:2.6/6.7e-5,area_for_1W_m2:1/2.6,heat_for_1W_W:1/6.7e-5},checks:{cases:1000,max_pressure_residual:err,max_heat_identity_residual:heatErr,max_flow_excess:mon,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
