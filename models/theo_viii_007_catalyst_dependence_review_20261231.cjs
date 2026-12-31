// THEO-VIII-007 — independent abstract renewal-accounting review of ICARUS-III-008.
// Pure probability; no nuclear design, operating prescription or experiment.
"use strict";
function review(){
 const p=0.0047,x=0.0018,q=1/(1+x),r=q*(1-p),mu=q/(1-r);
 // Pinned abstract break-even threshold and batch size from Icarus III008;
 // energy estimates are inherited and not independently measured.
 const M=100,B=5000,E=17.6,eta=0.4;
 const t0=B/(eta*E),s=Math.ceil(M*t0),t=s/M;
 const checks=[];let maxScaled=0;
 function check(name,pass){checks.push({name,pass:!!pass});if(!pass)throw Error(name)}
 function eq(name,a,b){const d=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxScaled=Math.max(maxScaled,d);check(name,d<2e-12)}
 const tail=k=>k<=0?1:q*Math.exp((k-1)*Math.log(r));
 const stoploss=a=>mu*Math.exp(a*Math.log(r));
 // Independent numerical tail summation, fixed marginal from the original model.
 function sumTail(a){
  let value=0,term=tail(a+1);
  for(let j=0;j<100000;j++){value+=term;term*=r}
  return value;
 }
 const optimalReal=t+1/Math.log(r);
 const admissible=[0,Math.floor(optimalReal),Math.ceil(optimalReal)].filter(a=>a>=0&&a<t);
 const bounds=admissible.map(a=>{
  const v=stoploss(a);eq("stop-loss tail identity "+a,v,sumTail(a));
  return {integer_cutoff:a,expected_positive_part:v,upper_probability:Math.min(1,v/(t-a))};
 });
 const best=bounds.reduce((u,v)=>v.upper_probability<u.upper_probability?v:u);
 const comonotonic=tail(Math.ceil(t));
 const markov=mu/t;
 eq("zero cutoff Markov",bounds[0].upper_probability,markov);
 check("stop-loss improves Markov",best.upper_probability<markov);
 check("comonotonic tail <= robust bound",comonotonic<=best.upper_probability);
 eq("inherited one-instance tail",comonotonic,0.009818212803929884);
 eq("inherited expected direct gain",mu*E/B,0.5415384615384511);
 eq("inherited expected useful gain",mu*E*eta/B,0.21661538461538044);
 // Regardless of joint dependence, fixed marginals preserve expected aggregate and input count.
 const expectedBatch=M*mu,grossExpected=M*mu*E,usefulExpected=M*mu*E*eta;
 eq("batch expectation linearity ratio",usefulExpected/(M*B),mu*E*eta/B);
 check("fixed marginal aggregate mean adverse",usefulExpected<M*B);
 // Model terminal-loss accounting: expected D per catalyst, D<=1.
 const expectedTerminalLoss=p*mu;
 check("terminal loss expectation in [0,1]",expectedTerminalLoss>=0&&expectedTerminalLoss<=1);
 eq("model event-weighted loss",expectedTerminalLoss/mu,p);
 eq("counting bound",expectedTerminalLoss/p,mu);
 check("uniform conditional loss bound holds",mu<=1/p);
 // Abstract illustrative heterogeneity, unrelated to any measured catalyst.
 // Every supplied instance eventually has exactly one terminal event loss.
 const types=[{weight:.5,loss:.5},{weight:.5,loss:.125}];
 const unweighted=types.reduce((a,z)=>a+z.weight*z.loss,0);
 const heterogeneousMean=types.reduce((a,z)=>a+z.weight/z.loss,0);
 const expectedLosses=types.reduce((a,z)=>a+z.weight*(1/z.loss)*z.loss,0);
 const eventWeighted=expectedLosses/heterogeneousMean;
 eq("weights sum",types.reduce((a,z)=>a+z.weight,0),1);
 eq("heterogeneous unweighted mean loss",unweighted,5/16);
 eq("heterogeneous unconditional expected events",heterogeneousMean,5);
 eq("terminal loss count once",expectedLosses,1);
 eq("event-weighted identity",eventWeighted,1/5);
 eq("event-weighted cap",heterogeneousMean,1/eventWeighted);
 check("unweighted reciprocal not a cap",heterogeneousMean>1/unweighted);
 check("true uniform lower bound sufficient",heterogeneousMean<=1/Math.min(...types.map(z=>z.loss)));
 // Finite probability controls over all joint couplings of two Bernoulli-valued counts.
 // Each marginal is 0 or 2, equiprobable; all couplings indexed by P(2,2).
 const finite=[0,.25,.5].map(b=>{
  const rows=[[0,0,b],[0,2,.5-b],[2,0,.5-b],[2,2,b]];
  const avg=rows.reduce((a,z)=>a+(z[0]+z[1])*z[2],0);
  const prob=rows.filter(z=>z[0]+z[1]>=4).reduce((a,z)=>a+z[2],0);
  eq("finite coupling mass "+b,rows.reduce((a,z)=>a+z[2],0),1);
  eq("finite coupling fixed aggregate expectation "+b,avg,2);
  eq("finite coupling event probability "+b,prob,b);
  check("finite coupling stoploss bound "+b,prob<=.5);
  return {joint_high_probability:b,mean_total:avg,probability_total_at_least_four:prob};
 });
 return {scope:"ICARUS-III-008 / THEO independent probability-accounting review",
  source_anchor:{p_model:p,x_model:x,abstraction:"Icarus III008 pinned mathematical marginal; not measured joint distribution",
    batch_size:M,per_instance_cost_MeV:B,event_energy_MeV:E,assumed_conversion:eta},
  marginal:{q,r,mean:mu,expected_terminal_loss_count:expectedTerminalLoss,model_event_weighted_loss:p},
  aggregate:{integer_total_threshold:s,threshold_per_instance:t,expected_count:expectedBatch,
   expected_gross_MeV:grossExpected,expected_useful_MeV:usefulExpected,total_input_MeV:M*B,
   expected_useful_to_input_ratio:usefulExpected/(M*B),Markov_upper:markov,
   stop_loss_bounds:bounds,best_robust_upper:best,fully_correlated_example_probability:comonotonic,
   original_IID_Chernoff_log10_upper_inherited:-90.80960606631717},
  abstract_heterogeneity:{types,instance_weighted_mean_loss:unweighted,reciprocal_instance_mean:1/unweighted,
   expected_events:heterogeneousMean,expected_terminal_losses:expectedLosses,event_weighted_effective_loss:eventWeighted},
  finite_couplings:finite,checks_total:checks.length,checks_passed:checks.filter(x=>x.pass).length,max_scaled_equality_residual:maxScaled,checks};
}
console.log(JSON.stringify(review(),null,2));
