"use strict";
// JANUS-IV-002: fixed mathematical reviewer controls, not an Aster model resweep.
// Unit d=1 unless specified; rho has ground-sector coherence c to one high level.
// Spectator population s is on lowest excited level (only if the high level is distinct).
function review(){
 let checks=0,maxResidual=0;
 const ck=(x,l)=>{if(!x)throw Error(l);checks++};
 const eq=(a,b,l)=>{maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<=2e-10*Math.max(1,Math.abs(a),Math.abs(b)),l)};
 const rows=[];
 for(const [label,q,n,f,s] of [
  ["exact_ground",0,2,0,0],
  ["diagonal_tail",.1,5,0,0],
  ["coherent_tail",.1,5,.5,0],
  ["pure_tail",.1,5,1,0],
  ["gap_state_partial_coherence",.1,1,.5,0],
  ["equal_population_partial",.5,1,.2,0],
  ["rare_partial_tail",1e-6,1e6,.5,0],
  ["mixed_excited_spectator",.2,5,.5,.05]
 ]){
  const a=1-q,b=q-s,c=f*Math.sqrt(a*b),d=1;
  const K=n*d,E=b*K+s*d,B=b*K*K+s*d*d;
  // Direct plane rotation of the 2x2 ground/high-energy block.
  const theta=.5*Math.atan2(2*c,a-b),co=Math.cos(theta),si=Math.sin(theta);
  const p0=co*co*a+2*co*si*c+si*si*b;
  const pn=si*si*a-2*co*si*c+co*co*b;
  const off=co*si*(b-a)+(co*co-si*si)*c;
  const eig=[p0,pn,s].sort((x,y)=>y-x);
  const passive=eig[1]*d+eig[2]*K;
  const W=E-passive;
  // Exact envelope for q and norm of ground-excited coherence.
  const D=Math.hypot(1-2*q,2*c);
  const delta=c===0?0:2*c*c/(D+1-2*q);
  const rem=Math.max(0,q-delta),lam=1-rem;
  const bound=Math.sqrt(q*B)-d*rem;
  const diag=Math.sqrt(q*B)-q*d;
  ck(a>=0&&b>=0&&s>=0&&c*c<=a*b+1e-14,"PSD block");
  eq(p0+pn+s,1,"trace");
  eq(off,0,"rotation residual");
  ck(eig[0]<=lam+1e-12,"largest eigenvalue bound");
  ck(passive>=d*rem-1e-12,"passive residual");
  ck(E<=Math.sqrt(q*B)+1e-12,"Cauchy moment");
  ck(W>=-1e-12&&W<=bound+1e-12,"work envelope");
  ck(bound<=Math.sqrt(q*B)+1e-12,"general ceiling");
  if(s===0){eq(W,bound,"sharp rank two");eq(p0,lam,"sharp max eigenvalue");}
  if(f===0)eq(bound,diag,"Aster diagonal reduction");
  if(f===1)eq(bound,Math.sqrt(q*B),"Aster pure reduction");
  if(label==="gap_state_partial_coherence")ck(W>0.027&&Math.abs(diag)<1e-12,"unqualified diagonal bound fails");
  if(s>0)ck(W<bound-1e-6,"strict mixed spectator control");
  rows.push({label,q,n,f,s,c,E,B,rotation_off_diagonal_residual:off,passive,work:W,diagonal_only_bound:diag,general_bound:Math.sqrt(q*B),coherence_bound:bound,lost_diagonal_subtraction:delta,ideal_inverse_reset_cost:W});
 }
 return {units:"energy in d units; B in d squared; c dimensionless",rows,checks,maxResidual};
}
if(typeof module!=="undefined")module.exports={review};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(review(),null,2));
