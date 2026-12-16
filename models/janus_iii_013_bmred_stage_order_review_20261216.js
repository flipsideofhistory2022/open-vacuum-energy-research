function run(){
 const w=.1,L=.1,gap=.0005,v=.01,N=10,A=3*N*w*L,Q=N*w*gap*v,Qh=Q*3600,eta=.6,gross=101,target=100,cap=1;
 const cases=[
 {name:"29_salted",j:29,delta:.020,b:[-1.01,1.76,1.11],proseStages:59,paperGED:4.6},
 {name:"29_clean",j:29,delta:.017,b:[0,.50,1.51],proseStages:50,paperGED:5.8},
 {name:"100_clean",j:100,delta:.022,b:[-3,6.25,1.96],proseStages:45,paperGED:10.3}
 ];let checks=0,maxIntegralError=0;
 function check(ok,msg){if(!ok)throw Error(msg);checks++}
 function near(a,b,t,msg){check(Math.abs(a-b)<=t,msg)}
 function integrate(b,x0,x1){return b[0]*(x1**3-x0**3)/3+b[1]*(x1*x1-x0*x0)/2+b[2]*(x1-x0)}
 function mid(b,n){let z=0;for(let i=0;i<n;i++){let c=(i+.5)/n;z+=(b[0]*c*c+b[1]*c+b[2])/n}return z}
 const rows=cases.map(c=>{
  const p=integrate(c.b,0,1),m1=mid(c.b,10000),m2=mid(c.b,20000);maxIntegralError=Math.max(maxIntegralError,Math.abs(p-m1),Math.abs(p-m2));near(m1,p,3e-9,"midpoint");near(m2,p,1e-9,"refined");near(integrate(c.b,1,0),-p,1e-12,"orientation");near(integrate(c.b,.5,.5),0,1e-12,"zero span");
  const nExact=1/c.delta,n=Math.round(nExact),ged=n*p/(1000*Qh),gedExact=nExact*p/(1000*Qh),wrong=c.proseStages*p/(1000*Qh);near(gedExact,c.paperGED,.12,"GED reconstruction");const totalP=p*n,area=A*n,scale=gross/totalP,feed=Q*scale,drop=eta*cap/(3*feed*n),auxAtCap=3*feed*n*drop/eta;
  near(auxAtCap,cap,1e-12,"pump ledger");near(totalP*scale,gross,1e-12,"gross scaling");near(ged*1000*feed*3600,gross,1e-10,"normalization");near(gross-auxAtCap,target,1e-12,"net");
  return {...c,nExact,n,stagePower_W:p,modelGED_rounded_kWh_m3:ged,modelGED_fractional_kWh_m3:gedExact,proseStageGED_kWh_m3:wrong,meanGPD_W_m2:p/A,nominalTotalGross_W:totalP,scaledMembrane_m2:area*scale,scaledAcid_L_h:feed*3600*1000,processOnlyPressureDropCap_Pa:drop,scaledAcid_m3_s:feed};
 });
 check(Math.abs(rows[0].proseStageGED_kWh_m3-rows[0].paperGED)>.7,"salt label mismatch");check(Math.abs(rows[1].proseStageGED_kWh_m3-rows[1].paperGED)>.7,"clean label mismatch");check(rows[0].n===50&&rows[1].n===59&&rows[2].n===45,"stage identity");
 const hi=rows[2],lo=rows[1],matchedLowGross=1000*lo.modelGED_rounded_kWh_m3*hi.scaledAcid_m3_s*3600;check(matchedLowGross<target,"fixed resource fallback");near(hi.scaledAcid_L_h*hi.modelGED_rounded_kWh_m3,gross,1e-10,"unit check");
 return {checks,maxIntegralError,nominalAcidFlow_L_h:1000*Qh,assumedPumpEfficiency:eta,rows,cleanComparison:{lowCurrentGrossAtHighCurrentAcidFlow_W:matchedLowGross,lowCurrentAcidFlowFactorForEqualGross:lo.scaledAcid_L_h/hi.scaledAcid_L_h,lowCurrentAreaFactorForEqualGross:lo.scaledMembrane_m2/hi.scaledMembrane_m2,lowCurrentPressureAllowanceFraction:lo.processOnlyPressureDropCap_Pa/hi.processOnlyPressureDropCap_Pa}};
}
console.log(JSON.stringify(run(),null,2));
