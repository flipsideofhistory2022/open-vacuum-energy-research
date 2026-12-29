"use strict";
// MAXWELL-V-001: one finite-window acceptance-control check, not a new Aster model.
// The two-point diagonal fixture is inherited from ASTER-V-001 (q=1e-6,n=1e6).
function review(){
  const q=1e-6,n=1000000,N=100000,alpha=.05,d=1;
  const k=n*d,work=k-d,B=q*k*k,mu=q*k,meanW=q*work;
  const pZero=Math.exp(N*Math.log1p(-q));
  const pAny=-Math.expm1(N*Math.log1p(-q));
  const pOne=N*q*Math.exp((N-1)*Math.log1p(-q));
  const pTwoOrMore=1-pZero-pOne;
  const oneEventMeanW=work/N;
  const markov=mu/alpha;
  const cantelli=mu+Math.sqrt(B*(1-alpha)/(N*alpha));
  let checks=0;
  function ck(x,label){checks++;if(!x)throw new Error(label)}
  ck(Math.abs(pZero+pAny-1)<1e-14,"binomial total");
  ck(Math.abs(pZero+pOne+pTwoOrMore-1)<1e-14,"binomial partition");
  ck(meanW<=mu,"mean work <= energy");
  ck(oneEventMeanW>mu,"single observed event crosses mean-energy ceiling");
  ck(pAny>alpha,"false-rejection probability above nominal alpha");
  ck(pTwoOrMore<alpha && pAny>alpha,"exact 95% upper count is one");
  ck(cantelli>=oneEventMeanW && cantelli<markov,"conservative finite-window control");
  ck((0+Math.sqrt(0*(1-alpha)/(N*alpha)))===0,"zero-preparation null");
  return {scope:"inherited hypothetical diagonal fixture; finite-window statistical contract review only",q,n,N,alpha,energyGapUnit:d,secondMomentGapSquared:B,meanInitialEnergyGap:mu,meanWorkGap:meanW,pZero,pAny,pOne,pTwoOrMore,oneEventMeanWorkGap:oneEventMeanW,exact95UpperMeanWorkGap:oneEventMeanW,cantelli95UpperAverageInitialEnergyGap:cantelli,markov95UpperAverageInitialEnergyGap:markov,checks,passed:checks};
}
if(typeof module!=="undefined")module.exports={review};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(review(),null,2));
