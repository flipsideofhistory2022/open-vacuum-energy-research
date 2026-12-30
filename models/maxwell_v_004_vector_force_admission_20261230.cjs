"use strict";
// MAXWELL-V-004: one vector-force admissibility diagnostic for Icarus III004.
// Conditional ideal photon-only compensation. No new plasma geometry or optimizer.
function review(inp){
 let checks=0,maxResidual=0;
 const ck=(v,m)=>{checks++;if(!v)throw Error(m)};
 const eq=(a,b,m)=>{const d=Math.abs(a-b);maxResidual=Math.max(maxResidual,d);ck(d<=2e-12*Math.max(1,Math.abs(a),Math.abs(b)),m)};
 const {c,aux,C}=inp.constants;
 const {w1,w2,F}=inp.main;
 const q=101,r=aux/c;
 const a=(w1+w2)/2,d=Math.abs(w1-w2)/2;
 // P <= a*S - C*S^2/2 + d*r, |F1-F2|<=r (equal C fixture).
 const Q=q-d*r,disc=a*a-2*C*Q;
 ck(Q>0&&disc>0,"lower force-root domain");
 // Rationalized small root.
 const Smin=2*Q/(a+Math.sqrt(disc));
 eq(a*Smin-C*Smin*Smin/2+d*r,q,"necessary force root");
 const limit=2*Math.asin(r/Smin);
 const qUsefulOnly=100,Q100=qUsefulOnly-d*r,S100=2*Q100/(a+Math.sqrt(a*a-2*C*Q100));
 eq(a*S100-C*S100*S100/2+d*r,qUsefulOnly,"minimum 100 W bus force root");
 const limit100=2*Math.asin(r/S100);
 const fixed=2*Math.asin(r/(2*F));
 const toArcsec=x=>x*180/Math.PI*3600;
 // Use stable residual formula rather than subtracting near-equal vector components.
 const residual=(F1,F2,theta)=>Math.hypot((F1+F2)*Math.sin(theta/2),(F1-F2)*Math.cos(theta/2));
 const power=(f1,f2)=>f1*w1+f2*w2-C*(f1*f1+f2*f2);
 const zero=residual(F,F,0);eq(zero,0,"force-balance null");
 eq(power(F,F),inp.main.gross,"pinned scalar power");
 eq(residual(F,F,fixed)*c,aux,"equal-force angle limit");
 const sampleAngle=.001*Math.PI/180;
 const photonAtSample=residual(F,F,sampleAngle)*c;
 ck(photonAtSample>aux,"misalignment power exceeds cap");
 // Even unequal currents are ruled out by necessary lower-force bound at sample angle.
 ck(Smin*Math.sin(sampleAngle/2)>r,"all feasible magnitude pairs excluded");
 // Zero-angle one-port / equal-force controls.
 eq(residual(F,0,sampleAngle),F,"single port force");
 eq(residual(F,F,Math.PI),2*F,"parallel forces control");
 eq(residual(F,F,limit),2*F*Math.sin(limit/2),"geometric identity");
 const relativeMismatch=r/F;
 const magCheck=residual(F,F+r,0)*c,magRoundoff=8*Number.EPSILON*c*Math.max(F,F+r);
 ck(Math.abs(magCheck-aux)<=magRoundoff,"magnitude error control with floating roundoff allowance");
 const proofControlTheta=limit*1.01;
 ck(Smin*Math.sin(proofControlTheta/2)>r,"above necessary threshold");
 return {scope:"Icarus III004 inherited illustrative scalar port powers with ideal photon-only active compensation, no external momentum sink",input:{w1,w2,C,F,c,aux,targetBus:q},forceSumLowerBound_N:Smin,maxResidual_N:r,necessaryAngle_rad:limit,necessaryAngle_arcsec:toArcsec(limit),equalNominalAngle_rad:fixed,equalNominalAngle_arcsec:toArcsec(fixed),nominalRelativeMagnitudeMismatch:relativeMismatch,exampleAngle_deg:.001,exampleEqualNominalPhotonPower_W:photonAtSample,exampleConditionalPhotonPowerLowerIfMismatchWithinCap_W:c*Smin*Math.sin(sampleAngle/2),gross100OnlyNecessaryAngle_arcsec:toArcsec(limit100),magnitudeControl:{calculated_W:magCheck,roundoffAllowance_W:magRoundoff},checks,maxResidual};
}
if(typeof module!=="undefined")module.exports={review};
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");const input=JSON.parse(fs.readFileSync("results/icarus_iii_004_dual_plasma_port_20261229.json","utf8"));console.log(JSON.stringify(review(input),null,2))}
