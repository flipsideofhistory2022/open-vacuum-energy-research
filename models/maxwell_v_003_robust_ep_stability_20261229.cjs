"use strict";
// MAXWELL-V-003: robust stability and finite-flux contract gate for ASTER-V-003.
// One inherited fixed nominal fixture, two illustrative uncertainty controls; no optimization.
function review(){
 let checks=0,maxResidual=0;
 const ck=(x,m)=>{checks++;if(!x)throw Error(m)};
 const eq=(a,b,m)=>{let d=Math.abs(a-b);maxResidual=Math.max(maxResidual,d);ck(d<=2e-12*Math.max(1,Math.abs(a),Math.abs(b)),m)};
 const g=1,k=1.2,J=(g+k)/4,root=Math.sqrt(g*k),critical=root/2;
 function exact(g,k,j){
   const s=k-g,m=(2*j-Math.sqrt(g*k))*(2*j+Math.sqrt(g*k));
   if(!(s>0&&m>0))return {stable:false,s,margin:m};
   const d=(g+k)**2/16-j*j,a=s/4,b=Math.sqrt(Math.max(0,d));
   const decay=d>0?m/(4*(a+b)):a;
   const B=4*j*j*g/(s*m),A=B*(1+k*s/(4*j*j)),F=k*B;
   eq(g*(A+1),F,"pump equality");
   eq(decay,a-b,"rationalized drift");
   return {stable:true,s,margin:m,driftDecay:decay,A,B,F,pump:g*(A+1)};
 }
 function gate(gl,gu,kl,ku,jl,ju){
   const slo=kl-gu,ratio=4*jl*jl-gu*ku;
   return {slo,marginLo:ratio,robustStable:slo>0&&ratio>0,
      inputs:{g:[gl,gu],k:[kl,ku],J:[jl,ju]}};
 }
 const nominal=exact(g,k,J),thresholdRelative=(J-critical)/J;
 eq(nominal.B,605,"nominal B");eq(nominal.F,726,"nominal F");
 eq(nominal.margin,(k-g)**2/4,"EP exact margin");
 const stableBand=gate(g,g,k,k,J*(1-.003),J*(1+.003));
 const crossBand=gate(g,g,k,k,J*(1-.005),J*(1+.005));
 ck(stableBand.robustStable,"0.3% control stable");ck(!crossBand.robustStable,"0.5% control not robust");
 const lowJ=exact(g,k,stableBand.inputs.J[0]),highJ=exact(g,k,stableBand.inputs.J[1]);
 ck(lowJ.stable&&highJ.stable&&lowJ.F>nominal.F&&highJ.F<nominal.F,"monotonic fixed-g k pump range");
 ck(!exact(g,k,crossBand.inputs.J[0]).stable,"witness unstable corner");
 ck(crossBand.inputs.J[0]<critical&&critical<crossBand.inputs.J[1],"threshold inside band");
 const nullCase=exact(0,2,.5);eq(nullCase.F,0,"passive null");
 const bRef=nominal.F/k, gRef=nominal.F/(1+bRef);
 eq(gRef*(bRef+1),nominal.F,"matched reference input");
 eq(k*bRef,nominal.F,"matched reference output");
 return {scope:"theoretical uncertainty controls only; no measured calibration",g,k,J,critical,thresholdRelative,nominal,stableBand:{...stableBand,lowerFlux:highJ.F,upperFlux:lowJ.F,lowerJ:lowJ,upperJ:highJ},crossBand:{...crossBand,unstableCorner:exact(g,k,crossBand.inputs.J[0]),finiteUniformStationaryBound:false},nullCase,matchedReference:{gain:gRef,pump:nominal.F,load:nominal.F},checks,maxResidual};
}
if(typeof module!=="undefined")module.exports={review};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(review(),null,2));
