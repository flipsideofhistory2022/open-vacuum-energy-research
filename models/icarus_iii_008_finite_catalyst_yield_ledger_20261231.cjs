// ICARUS-III-008: finite stochastic catalyst yields and energy-accounting sensitivity; no engineering model
function run(){
 const started=Date.now(),p=.0047,x=.0018,E=17.6,B=5000,eta=.4,qexp=1/(1+x),qd=Math.exp(-x),a=.001,tlo=x*.001,thi=(x-(1-a)*tlo)/a,qmix=(1-a)*Math.exp(-tlo)+a*Math.exp(-thi),checks=[];
 const test=(name,pass)=>checks.push({name,pass:!!pass}),near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
 function calc(q,p,name){
  const r=q*(1-p),mean=q/(1-r),variance=q*(1+r)/(1-r)**2-mean**2,Ngross=Math.ceil(B/E),Nuseful=Math.ceil(B/(eta*E));
  const tail=n=>Math.exp(Math.log(q)+(n-1)*Math.log(r));
  const gainGross=mean*E/B,gainUseful=eta*gainGross;
  function chernoff(M,per){
   if(per<=mean)return {log10_upper:0,t:0};
   let lo=0,hi=-Math.log(r)*(1-1e-10);
   function fn(t){const z=Math.exp(t),den=1-r*z,G=1-q+q*(1-r)*z/den;return {lg:Math.log(G),deriv:q*(1-r)*z/(den**2*G)}}
   for(let j=0;j<100;j++){const m=(lo+hi)/2;if(fn(m).deriv<per)lo=m;else hi=m;}
   const t=(lo+hi)/2;return {log10_upper:M*(fn(t).lg-t*per)/Math.LN10,t};
  }
  let pm=1-q,first=0,second=0,mass=pm,P=q*(1-r);
  for(let k=1;k<=100000;k++){mass+=P;first+=k*P;second+=k*k*P;P*=r;}
  test(name+" probability normalization",near(mass,1));test(name+" mean recurrence",near(first,mean));test(name+" variance recurrence",near(second-first**2,variance,1e-8));
  if(p>0)test(name+" loss bound",mean<=1/p+1e-10);
  return {name,q,p,r,mean,variance,grossEnergy_MeV:mean*E,usefulEnergy_MeV:mean*E*eta,gainGross,gainUseful,netUseful_MeV:mean*E*eta-B,gross_threshold:Ngross,useful_threshold:Nuseful,prob_single_gross:tail(Ngross),prob_single_useful:tail(Nuseful),batch100_useful_tail_chernoff:chernoff(100,B/(eta*E)),required_source_cost_recovery_fraction_at_eta:Math.max(0,1-gainUseful)};
 }
 const rows=[calc(qexp,p,"reference exponential clock"),calc(qd,p,"same-mean deterministic clock"),calc(qmix,p,"same-mean synthetic heterogeneous clock"),calc(qexp,0,"zero loss exponential clock"),calc(qd,0,"zero loss deterministic clock"),calc(qmix,0,"zero loss abstract heterogeneous clock"),calc(1,p,"instant-cycle loss-only optimistic cap")];
 test("mean waiting equal",near((1-a)*tlo+a*thi,x,1e-14));test("Jensen deterministic lower",qd<=qexp&&qd<=qmix);
 test("reference rational denominator",near(rows[0].mean,1/(p+x)));
 test("zero-loss exponential clock",near(rows[3].mean,1/x));
 test("loss-only ceiling",near(rows[6].mean,1/p));
 test("all nonzero-loss cases gross negative",rows.filter(z=>z.p>0).every(z=>z.gainGross<1));
 test("mean alone not decisive zero-loss",rows[3].gainUseful<1&&rows[5].gainUseful>1);
 let maxMomentResidual=0;
 for(let pi of [0,.001,.0047,.01,.05])for(let qi of [.2,.5,.9,.99,.999]){let r=qi*(1-pi),M=qi/(1-r),m2=qi*(1+r)/(1-r)**2,G=z=>1-qi+qi*(1-r)*z/(1-r*z);
  const residual=Math.abs(G(1)-1);maxMomentResidual=Math.max(residual,maxMomentResidual);test("generating function normalization",residual<1e-12);test("mean positive",M>0&&m2>=M*M);if(pi>0)test("loss-only limit",M<=1/pi+1e-10);}
 return {scope:"ICARUS-III-008",runtime:"JavaScript V8 tool isolate",elapsed_ms:Date.now()-started,source_anchor:{reported_mean_fusions:150,stat_uncertainty:4,systematic_uncertainty:20,reported_source:"Jones et al PRL 56,588 (1986) abstract; no raw data",p_model:p,mean_wait_over_lifetime_model:x,beam_energy_MeV_per_delivered_muon_assumed_published_estimate:B,event_energy_MeV:E,conversion_assumed:eta,accelerator_wall_loss_assumed:0,model_source:"2021 IOP DOI10.1088/2515-7655/abfb4b indexed text for p,x,5–6 GeV estimate and 17.6 MeV; eta=0.4 hypothetical; separate source estimates not synchronized"},abstract_distribution_counterexample:{rare_probability:a,tlo_over_lifetime:tlo,thi_over_lifetime:thi,mean_wait_over_lifetime:(1-a)*tlo+a*thi,q_deterministic:qd,q_exponential:qexp,q_heterogeneous:qmix},rows,measured_central_ideal_fusion_energy_MeV:150*E,measured_central_useful_energy_MeV:150*E*eta,illustrative_sum_of_error_magnitudes_upper_not_CI:174*E/B,checks_passed:checks.filter(c=>c.pass).length,checks_total:checks.length,failed:checks.filter(c=>!c.pass),maxMomentResidual};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
