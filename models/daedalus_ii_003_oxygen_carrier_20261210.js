function run(){
 const R=8.314462618,F=96485.33212,T=298.15,RT=R*T,H=1.3,D=2.1e-9,L=1e-4,Db=5.8e-12,Cb=20,K=D*H/L,Jcap=Db*Cb/L;
 function optimum(ph,pl,k,jcap,lossV=0){
  const zero={x:0,j:0,V:0,P:0,exergy:0,diss:0};
  if(ph===pl)return zero;
  const max=(ph-pl)/2,c=jcap/k,loss=4*F*lossV/RT;
  const log=x=>Math.log((ph-x)/(pl+x)),der=x=>log(x)-loss-(x+c)*(1/(ph-x)+1/(pl+x));
  function at(x){const j=k*x+jcap,V=RT/(4*F)*log(x)-lossV,P=4*F*j*V,exergy=j*RT*Math.log(ph/pl);return {x,j,V,P,exergy,diss:exergy-P};}
  // f'' sign follows c*(ph-pl)-2*ph*pl-(ph-pl+2*c)*x.
  let peak=Math.max(0,Math.min(max,(c*(ph-pl)-2*ph*pl)/(ph-pl+2*c))),best=at(0);
  if(der(peak)>0){let lo=peak,hi=max;for(let i=0;i<100;i++){let mid=(lo+hi)/2;if(der(mid)>0)lo=mid;else hi=mid;}const q=at((lo+hi)/2);if(q.P>best.P)best=q;}
  return best.P>0?best:zero;
 }
 const ph=.21,pl=.01,baseline=optimum(ph,pl,K,0),upper=optimum(ph,pl,K,Jcap),upper5mV=optimum(ph,pl,K,Jcap,.005);
 const E0=RT/(4*F)*Math.log(ph/pl);
 let seed=1312,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),maxGridExcess=0,maxLedger=0,minDiss=Infinity;
 for(let i=0;i<1000;i++){
  const l=.001+.15*rand(),h=l+.01+.5*rand(),k=1e-6+1e-3*rand(),c=k*.2*rand(),lossV=.001*rand(),o=optimum(h,l,k,c,lossV);
  for(let a=0;a<=500;a++){const x=(h-l)*a/1000,j=k*x+c,V=RT/(4*F)*Math.log((h-x)/(l+x))-lossV;maxGridExcess=Math.max(maxGridExcess,4*F*j*V-o.P);}
  minDiss=Math.min(minDiss,o.diss);maxLedger=Math.max(maxLedger,Math.abs(o.exergy-o.P-o.diss));
 }
 if(maxGridExcess>1e-12||minDiss< -1e-12||maxLedger>1e-12)throw Error("check");
 return {inputs:{T_K:T,p_high_bar:ph,p_low_bar:pl,water_H_mol_m3_bar:H,water_D_m2_s_assumed:D,film_m_assumed:L,carrier_D_m2_s_reported_estimate:Db,heme_mol_m3_reported:Cb},K_mol_m2_s_bar:K,Jcap_mol_m2_s:Jcap,OCV_V:E0,baseline,upper,upper5mV,ratio:upper.P/baseline.P,ratio5mV:upper5mV.P/baseline.P,constant_pressure_null:optimum(.1,.1,K,Jcap),checks:{cases:1000,grid_comparisons:501000,max_grid_excess_W_m2:maxGridExcess,max_ledger_residual_W_m2:maxLedger,min_diss_W_m2:minDiss,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
