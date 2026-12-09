function run(log){
 const R=9000,Rin=1e7, E=1.5;
 log("Battery dummy: 1.5 V nominal; calibrate actual emf and resistances, never treat nominal as reference.");
 for(const v of [.03,.1,.215,.681,.8]){
  const rs=R*(E/v-1),rp=R*Rin/(R+Rin),loaded=E*rp/(rs+rp);
  log(`target ${v.toFixed(3)} V: Rs=${(rs/1000).toFixed(3)} kohm; meter selected ${(loaded*1000).toFixed(4)} mV, disturbance ${((loaded-v)*1000).toFixed(4)} mV`);
 }
 for(const n of [1,7,16]){const V=5,limit=.0002,iso=1e9;let error=n*V/iso*R;log(`${n} equivalent 5V leakage paths, 1 Gohm each: ${ (error*1000).toFixed(3)} mV, required each ${(n*V*R/limit/1e9).toFixed(3)} Gohm`)}
 for(const tau of [.001,.01,.05,.1]){let settle=tau*Math.log(1.6/.0005);log(`tau=${tau*1000} ms: step 1.6 V to 0.5 mV in ${(settle*1000).toFixed(3)} ms`)}
 const Rlim=1e6;log(`5 V through 1 Mohm: maximum fault current ${5/Rlim*1e6} uA`);
 let n=0;for(let i=1;i<=100;i++)for(let j=1;j<=100;j++){let rs=i*1000,ri=j*1e6, rp=1/(1/R+1/ri),v0=E*R/(rs+R),v1=E*rp/(rs+rp),p=v1*v1/R,pm=v1*v1/ri,ps=(E-v1)**2/rs,src=E*(E-v1)/rs;if(Math.abs(src-p-pm-ps)>1e-14||v1>v0)throw Error("ledger");n++}log(`${n} passive divider power-ledger checks passed`);
}
run(console.log);
