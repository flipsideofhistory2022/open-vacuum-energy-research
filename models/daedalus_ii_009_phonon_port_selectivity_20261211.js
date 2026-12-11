function run(){
 const k=8.617333262145e-5,Th=350,Tc=300,E=.03,gH=1,gC=1,G=1;
 const n=(E,T)=>1/Math.expm1(E/(k*T));
 function state(w,t,s,params={Th,Tc,E,gH,gC,G}){
  const {Th,Tc,E,gH,gC,G}=params,nh=n(E,Th),nc=n(E,Tc);
  const a=G/(1+Math.exp((w-E)/(2*k*Tc))),b=G-a,c=b,d=a;
  const AH=gH*nh,BH=gH*(1+nh),AC=gC*nc,BC=gC*(1+nc),A=t*AH+s*AC,B=t*BH+s*BC;
  const z0=b*d+b*B+A*d,zL=a*d+a*B+c*B,zR=c*b+c*A+a*A,Z=z0+zL+zR,p0=z0/Z,pL=zL/Z,pR=zR/Z;
  const JH=t*(pL*AH-pR*BH),JC=s*(pL*AC-pR*BC),J=pR*d-p0*c,W=w*J,QH=E*JH,Qcold=E*(-JC)+(E-w)*J,S=Qcold/(k*Tc)-QH/(k*Th);
  const Z0=b*d+a*d+c*b;
  const Dhot=(b+a+c)*BH+(d+c+a)*AH,Dcold=(b+a+c)*BC+(d+c+a)*AC;
  const Nh=a*d*AH-b*c*BH,Nc=a*d*AC-b*c*BC;
  const formula=(t*Nh+s*Nc)/(Z0+t*Dhot+s*Dcold);
  return {w,t,s,J,JH,JC,W,QH,Qcold,S,eta:QH>0?W/QH:null,stationarity:Math.max(Math.abs(p0*a-pL*b-J),Math.abs(JH+JC-J)),formula,coeff:{Z0,Dhot,Dcold,Nh,Nc},p0,pL,pR};
 }
 function stall(t,s,p={Th,Tc,E,gH,gC,G}){const A=t*p.gH*n(p.E,p.Th)+s*p.gC*n(p.E,p.Tc),B=A+t*p.gH+s*p.gC;return B>0?p.E+k*p.Tc*Math.log(A/B):0;}
 function opt(t,s,p={Th,Tc,E,gH,gC,G},N=300){
  const lim=Math.max(0,stall(t,s,p)),step=lim/N;
  let best=state(0,t,s,p);
  for(let i=1;i<=N;i++){const q=state(i*step,t,s,p);if(q.W>best.W)best=q;}
  let h=step;
  for(let i=0;i<10;i++){const w=best.w;for(let j=-5;j<=5;j++){const v=w+j*h/5;if(v>=0&&v<=lim){const q=state(v,t,s,p);if(q.W>best.W)best=q;}}h/=5;}
  return best;
 }
 const base=opt(1,1),p=base.coeff;
 function fixedThreshold(s){return (base.J*p.Z0+s*(base.J*p.Dcold-p.Nc))/(p.Nh-base.J*p.Dhot);}
 function optimizedThreshold(s){
  if(opt(0,s).W>=base.W)return 0;
  if(opt(1,s).W<base.W-1e-15)return null;
  let a=0,b=1;for(let i=0;i<52;i++){const m=(a+b)/2;if(opt(m,s).W>=base.W)b=m;else a=m;}return (a+b)/2;
 }
 const cases=[0,.1,.25,.5,1].map(s=>{const t=optimizedThreshold(s);return {cold_retention:s,minimum_hot_retention_at_original_load:fixedThreshold(s),minimum_hot_retention_reoptimized:t,full_hot:opt(1,s),half_hot:opt(.5,s)};});
 const etaTE=(1-Tc/Th)*(Math.sqrt(2)-1)/(Math.sqrt(2)+Tc/Th);
 const t=.5,s=.1,q=opt(t,s),baseStall=state(stall(1,1),1,1),filteredStall=state(stall(t,s),t,s);
 let seed=1323,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),er=0,stat=0,formulaError=0,minS=Infinity,car=0,thresholdError=0,gridExcess=0;
 for(let i=0;i<1000;i++){
  const Tc=100+300*rand(),Th=Tc+1+200*rand(),E=.002+.08*rand(),gH=.1+3*rand(),gC=.1+3*rand(),G=.1+3*rand(),params={Th,Tc,E,gH,gC,G},t=.01+.99*rand(),s=.01+.99*rand(),w=E*rand(),q=state(w,t,s,params);
  er=Math.max(er,Math.abs(q.QH-q.W-q.Qcold));stat=Math.max(stat,q.stationarity);formulaError=Math.max(formulaError,Math.abs(q.J-q.formula));minS=Math.min(minS,q.S);car=Math.max(car,q.W-q.QH*(1-Tc/Th));
  const v=opt(1,1,params,100),c=v.coeff,ss=rand(),tt=(v.J*c.Z0+ss*(v.J*c.Dcold-c.Nc))/(c.Nh-v.J*c.Dhot);if(tt>=0&&tt<=1)thresholdError=Math.max(thresholdError,Math.abs(state(v.w,tt,ss,params).W-v.W));
  let best=opt(t,s,params,100),lim=stall(t,s,params);for(let j=0;j<=200;j++)gridExcess=Math.max(gridExcess,state(lim*j/200,t,s,params).W-best.W);
 }
 const equilibrium=state(0,1,1,{Th:Tc,Tc,E,gH,gC,G});
 if(Math.max(er,stat,formulaError,car,thresholdError,gridExcess)>1e-10||minS< -1e-10||Math.abs(equilibrium.J)>1e-12||Math.abs(equilibrium.QH)>1e-12)throw Error("validation");
 return {inputs:{Th_K:Th,Tc_K:Tc,gap_eV:E,hot_rate:gH,cold_rate:gC,lead_rate:G,units:"eV/t0 per dot pair, rates arbitrary t0^-1; illustrative, not calibrated"},base,baseStall,cases,example:{hot_retention:t,cold_retention:s,...q,power_ratio:q.W/base.W,hot_heat_matched_ZT1_TE_efficiency:etaTE,hot_heat_matched_ZT1_TE_power:q.QH*etaTE},filteredStall,equilibrium,checks:{cases:1000,grid_comparisons:201000,max_energy_residual:er,max_stationarity:stat,max_formula_error:formulaError,min_entropy:minS,max_carnot_excess:car,max_fixed_threshold_error:thresholdError,max_grid_excess:gridExcess,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
