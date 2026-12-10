function audit(){
 const C=.01,Vs=3.3,R=160,Vlo=2,Vhi=3.2,energy=v=>C*v*v/2,delta=energy(Vhi)-energy(Vlo),q=C*(Vhi-Vlo),source=Vs*q,loss=source-delta,t=R*C*Math.log((Vs-Vlo)/(Vs-Vhi));
 const assertions=[Math.abs(delta-.0312)<1e-14,Math.abs(q-.012)<1e-14,Math.abs(source-.0396)<1e-14,Math.abs(loss-.0084)<1e-14,Math.abs(Vs-(Vs-Vlo)*Math.exp(-t/(R*C))-Vhi)<1e-14,loss>=0,Math.abs(delta+loss-source)<1e-14];
 // Cross-check ideal RC recharge energy via midpoint numerical integration.
 let integral=0,diss=0;const N=65536,dt=t/N;
 for(let k=0;k<N;k++){const i=(Vs-Vlo)/R*Math.exp(-(k+.5)*dt/(R*C));integral+=Vs*i*dt;diss+=R*i*i*dt}
 assertions.push(Math.abs(integral-source)<1e-10,Math.abs(diss-loss)<1e-10);
 if(assertions.some(x=>!x))throw Error("ledger check failed");
 return {nominal:{C_F:C,source_V:Vs,series_ohm:R,low_V:Vlo,high_V:Vhi},capacitor_replenishment_mJ:delta*1000,ideal_source_import_mJ:source*1000,ideal_resistor_heat_mJ:loss*1000,ideal_charge_seconds:t,nominal_threshold_code_high_V:2621*5/4095,reference_21nW_equivalent_days:delta/21e-9/86400,reference_135uJ_energy_packets:delta/135e-6,quadrature:{source_J:integral,resistor_J:diss,steps:N},checks:assertions.length,scope:"conditional ideal capacitor and series resistor; no measured recharge energy or timings"};
}
console.log(JSON.stringify(audit(),null,2));
