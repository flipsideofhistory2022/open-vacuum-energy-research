function run(log){
 const k=1.380649e-23,hbar=1.054571817e-34,T0=300,Tc=.15,dT=.105,Th=Tc+dT;
 const fac=k*k/hbar,ysr=1.36e-4*fac,kondo=.27e-4*fac,py=ysr*dT*dT/4,pk=kondo*dT*dT/4;
 log(`Nominal PF YSR=${ysr.toExponential(9)} W/K² Kondo=${kondo.toExponential(9)} W/K² ratio=${ysr/kondo}`);
 for(const d of [.09,.105,.12])log(`Illustrative affine constant-PF dT=${d} K: YSR=${ysr*d*d/4/1e-18} aW Kondo=${kondo*d*d/4/1e-18} aW (not uncertainty interval; reported PF itself uses measured dT)`);
 log(`Nominal matched-power proxy difference ${(py-pk)/1e-18} aW; Carnot refrigerator COP at assumed Tc=${Tc} K and T0=${T0} K = ${Tc/(T0-Tc)}`);
 for(const p of [pk,py,py-pk])for(const eta of [1,.5,.1]){
  const cop=Tc/(T0-Tc),saved=eta*p*(1+1/cop);
  log(`P=${p/1e-18} aW eta_export=${eta} ideal refrigerator facility benefit ${saved/1e-15} fW at zero added cold load/auxiliary work; cold parasitic threshold ${eta*p*(1+cop)/1e-18} aW`);
 }
 log(`If cold maintained by refrigerator and hot heat is sole supplied reservoir at ${Th} K: net upper per unit hot heat ${1-T0/Th}; if heater creates gradient with electricity, count heater input separately.`);
 let seed=70;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
  const c=.01+300*u(),hot=c+300*u(),amb=c+300*u(),Q=.001+u(),P=Q*(1-c/hot)*u(),qc=Q-P,wr=qc*(amb/c-1);
  if(P-wr>Q*(1-amb/hot)+1e-10)throw Error("Carnot");
  const a=u(),p=u(),L=u(),A=u(),cop=.001+u(),G=a*p+(a*p-L)/cop-A,threshold=a*p*(1+cop)-cop*A;
  if(Math.abs(G-(threshold-L)/cop)>1e-10)throw Error("matched service");
 }
 log("PASS 10000 Carnot cascade and matched-refrigeration accounting checks");
}
run(console.log);
