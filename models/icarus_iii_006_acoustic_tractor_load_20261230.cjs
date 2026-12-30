// ICARUS-III-006: conditional moving acoustic mode-conversion and towing ledger
function run(){
 const start=Date.now(),c=1480,theta=50.6*Math.PI/180,m=Math.cos(theta),T0=.001,P=T0*c/(1-m),rho=1000,area=1e-4,Cd=1,K=.5*rho*area*Cd;
 function calc(v,f=1,p=P,q=1,k=K){
  const s=v/c,r=(1+s*m)/(1+s*q),out=f*r*p,forceZ=p/c*(m-f*r*q),waveWork=-v*forceZ,heat=(1-f)*p*(1+s*m),drag=k*v*v,loadForce=-forceZ-drag,loadWork=v*loadForce;
  return {v_m_s:v,f,q,ratio:r,incident_W:p,out_W:out,heat_W:heat,Fz_N:forceZ,waveWork_W:waveWork,drag_N:drag,drag_W:v*drag,loadForce_N:loadForce,loadPower_W:loadWork,efficiency:loadWork/p,ledger_error_W:p-out-heat-waveWork};
 }
 const w=Math.sqrt(T0/(3*K)),v=2*w/(1+Math.sqrt(1+4*w/c)),opt=calc(v),staticCase=calc(0),f0=m,fV=m*(1+v/c)/(1+v*m/c),rows=[0,.5,1,1.5,2].map(z=>calc(z*v)),reflectanceRows=[0,.5,f0,fV,.8,1].map(f=>calc(v,f));
 const checks=[];let maxResidual=0;function check(n,b){checks.push({name:n,pass:!!b})};const near=(a,b,t=1e-12)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
 for(let vi=0;vi<=10;vi++)for(let fi=0;fi<=10;fi++)for(let qi=0;qi<=10;qi++){
  const x=calc(vi*c/20,fi/10,P,qi/5-1,0);maxResidual=Math.max(maxResidual,Math.abs(x.ledger_error_W));
  check("ledger and passivity",near(x.ledger_error_W,0)&&x.heat_W>=-1e-14&&x.out_W>=0);
  check("frequency invariant",near(x.ratio*(1+x.v_m_s/c*x.q),1+x.v_m_s/c*m));
  check("axial out mode optimal",x.Fz_N>=calc(x.v_m_s,x.f,P,1,0).Fz_N-1e-12);
 }
 check("stationary anchor",near(-staticCase.Fz_N,T0));
 check("static reflection threshold",Math.abs(calc(0,f0).Fz_N)<1e-15);
 check("moving threshold",Math.abs(calc(v,fV).Fz_N)<1e-15&&fV>f0);
 check("absorber pushes",calc(0,0).Fz_N>0);
 check("no power at stall",opt.loadPower_W>0&&staticCase.loadPower_W===0);
 check("stationarity",Math.abs(T0/(1+v/c)**2-3*K*v*v)<1e-15);
 const brute=Array.from({length:20001},(_,i)=>calc(2*v*i/20000).loadPower_W);check("brute optimum",Math.abs(Math.max(...brute)-opt.loadPower_W)<1e-14);
 check("matched conventional redirector identical",near(opt.Fz_N,calc(v,1,P,1,K).Fz_N));
 check("direct tow work ledger",near(opt.loadPower_W+opt.drag_W,opt.waveWork_W));
 const Umax=1,effBound=(1-m)*Umax/(c+Umax);
 check("cap matches dragless ideal",near(calc(Umax,1,1,1,0).efficiency,effBound));
 return {scope:"ICARUS-III-006",runtime:"JavaScript V8 tool isolate",elapsed_ms:Date.now()-start,fixture:{source:"Démoré et al. PRL 112 174302 (2014), measured static pulling force up to 1 mN and angle 50.6 deg; input acoustic power inferred ideal model, not measured; synthetic drag",theta_deg:50.6,c_m_s:c,mu:m,static_pull_N:T0,ideal_intercepted_acoustic_W:P,rho_kg_m3:rho,area_m2:area,Cd,K_kg_m:K},static_reflection_fraction_threshold:f0,moving_threshold:fV,optimum:opt,rows,reflectanceRows,quasistatic_v_m_s:w,max_pulling_efficiency_for_1m_s_dragless:effBound,min_captured_acoustic_W_for_100W_useful_at_v_le_1m_s:100/effBound,max_energy_residual_W:maxResidual,checks_total:checks.length,checks_passed:checks.filter(x=>x.pass).length,failed:checks.filter(x=>!x.pass),controls:checks.slice(-10)};
}
if(typeof module!=='undefined' && require.main===module) console.log(JSON.stringify(run(),null,2));
