"use strict";
// JANUS-IV-003: independent stationary flat-bath work-observable review.
// Normalized hbar=omega=1; all parameters are synthetic/inherited theory.
function review(){
 let checks=0,maxResidual=0;
 function ck(x,label){if(!x)throw Error(label);checks++}
 function eq(a,b,label,tol=2e-12){maxResidual=Math.max(maxResidual,Math.abs(a-b));ck(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),label+": "+a+" vs "+b)}
 function solve(A,b){
   const M=A.map((r,i)=>[...r,b[i]]);
   for(let i=0;i<3;i++){
     let k=i;for(let j=i+1;j<3;j++)if(Math.abs(M[j][i])>Math.abs(M[k][i]))k=j;
     [M[i],M[k]]=[M[k],M[i]];
     const p=M[i][i];if(Math.abs(p)<1e-16)throw Error("singular system");for(let j=i;j<4;j++)M[i][j]/=p;
     for(let l=0;l<3;l++)if(l!==i){const f=M[l][i];for(let j=i;j<4;j++)M[l][j]-=f*M[i][j]}
   }
   return M.map(r=>r[3]);
 }
 const rows=[];
 for(const [label,delta,Omega,gamma] of [
  ["inherited_flat_negative_detuning",-.15,.1,1e-4],
  ["same_case_smaller_linewidth",-.15,.1,1e-5],
  ["positive_detuning_control",.15,.1,1e-4],
  ["resonance_control",0,.2,1e-4],
  ["no_drive_negative_detuning",-.15,0,1e-4],
  ["no_drive_positive_detuning",.15,0,1e-4]
 ]){
   const omega=1,omega0=omega+delta,R=Math.hypot(delta,Omega);
   const D0=4*delta*delta+2*Omega*Omega,D=D0+gamma*gamma;
   const x=-4*delta*Omega/D,y=2*Omega*gamma/D,z=-(4*delta*delta+gamma*gamma)/D;
   const A=[[-gamma/2,-delta,0],[delta,-gamma/2,-Omega],[0,Omega,-gamma]];
   const numeric=solve(A,[0,0,gamma]);
   [x,y,z].forEach((v,i)=>eq(v,numeric[i],"independent stationary solver"));
   eq(-gamma*x/2-delta*y,0,"dx");eq(delta*x-gamma*y/2-Omega*z,0,"dy");eq(Omega*y-gamma*(z+1),0,"dz");
   ck(Math.hypot(x,y,z)<=1+1e-12,"physical density matrix");
   const excit=(1+z)/2,drive=omega*Omega*y/2;
   const dissipated=gamma*(omega0*(z+1)/2+Omega*x/4);
   const bareJumpGap=gamma*omega0*excit;
   const cs2=Omega*Omega/(4*R*R),theo=gamma*omega*cs2/(1-2*cs2);
   eq(drive,dissipated,"direct signed drive vs full instantaneous-H dissipator");
   eq(drive,gamma*omega*excit,"carrier-weighted mean count");
   eq(theo,gamma*omega*Omega*Omega/D0,"secular flat result");
   eq(drive,theo*D0/D,"finite-linewidth correction");
   ck(drive>=-1e-15,"no negative stationary drive");
   if(Omega===0){eq(drive,0,"ground no-drive null");eq(excit,0,"ground state")}
   if(Omega>0){eq((bareJumpGap-drive)/gamma,delta*excit,"bare energy weighting error");ck(drive>0,"driven control")}
   const phiCancel=x===0||Omega===0?null:Math.atan(-y/x);
   const phaseRows=phiCancel===null?[]:[-Math.abs(phiCancel),-.01*Math.PI/180,-.001*Math.PI/180,0,.001*Math.PI/180,.01*Math.PI/180,Math.abs(phiCancel)].map(phi=>{
      const yMeas=y*Math.cos(phi)+x*Math.sin(phi),pMeas=Omega*omega*yMeas/2;
      return {phase_deg:phi*180/Math.PI,y_meas:yMeas,apparent_power_over_hbar_omega_gamma:pMeas/gamma,relative_power_error:(pMeas-drive)/drive};
   });
   if(phiCancel!==null){eq(y*Math.cos(phiCancel)+x*Math.sin(phiCancel),0,"exact phase-cancellation witness");eq(Math.abs(Math.tan(phiCancel)),gamma/(2*Math.abs(delta)),"phase calibration threshold")}
   rows.push({label,delta,Omega,gamma,R,steadyBloch:[x,y,z],independentSolution:numeric,excitedPopulation:excit,directDrivePowerOverHbarOmegaGamma:drive/gamma,heatOutOverHbarOmegaGamma:dissipated/gamma,bareGapWeightedCountOverHbarOmegaGamma:bareJumpGap/gamma,secularTheoPowerOverHbarOmegaGamma:theo/gamma,absoluteNormalizedPowerDifference:(theo-drive)/gamma,phase_cancel_deg:phiCancel===null?null:phiCancel*180/Math.PI,phaseRows});
 }
 ck(rows[1].absoluteNormalizedPowerDifference<rows[0].absoluteNormalizedPowerDifference/90,"quadratic linewidth correction");
 eq(rows[0].secularTheoPowerOverHbarOmegaGamma,0.09090909090909088,"pinned Theo flat case");
 ck(rows[0].phaseRows[0].relative_power_error<-.999999999,"phase error can cancel apparent drive");
 return {units:"omega=hbar=1; normalized power P/(hbar omega gamma); all model inputs hypothetical",rows,checks,maxResidual};
}
if(typeof module!=="undefined")module.exports={review};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(review(),null,2));
