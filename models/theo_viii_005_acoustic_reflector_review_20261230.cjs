// THEO-VIII-005: independent kinematic review of ICARUS-III-006 ideal comparator.
// Run: node models/theo_viii_005_acoustic_reflector_review_20261230.cjs
"use strict";
function review(){
 const c=1480, theta_deg=50.6, m=Math.cos(theta_deg*Math.PI/180), a0=Math.sin(theta_deg*Math.PI/180);
 // From Icarus III006 pinned result, synthetic speed, not measured.
 const P=4.051802993387039, vOpt=0.08164515408521476;
 const dot=(u,w)=>u[0]*w[0]+u[1]*w[1], norm=u=>Math.hypot(...u);
 const checks=[];let maxEqualityResidual=0;
 function check(label,truth){checks.push({label,pass:!!truth});if(!truth)throw Error(label)}
 function eq(label,x,y){const e=Math.abs(x-y);maxEqualityResidual=Math.max(maxEqualityResidual,e);check(label,e<=2e-12*Math.max(1,Math.abs(x),Math.abs(y)))}
 const rows=[];
 for(const [label,v] of [["stall",0],["inherited_optimum",vOpt],["inherited_speed_cap",1]]){
  const s=v/c, r=(1+s*m)/(1+s);
  for(const side of [1,-1]){
   const tag=label+" side="+side;
   const Ki=[side*a0,m], Ko=[0,r], d=[Ki[0]-Ko[0],Ki[1]-Ko[1]], L=norm(d);
   const n=d.map(x=>x/L), t=[-n[1],n[0]];
   const kt=dot(Ki,t), kNi=dot(Ki,n), kNo=dot(Ko,n);
   const W=norm(Ki)+s*Ki[1], A=s*n[1], B=W-s*t[1]*kt;
   const disc=B*B-(1-A*A)*kt*kt;
   const kPlus=(-A*B+Math.sqrt(disc))/(1-A*A), kMinus=(-A*B-Math.sqrt(disc))/(1-A*A);
   const relIn=dot([Ki[0]/norm(Ki),Ki[1]/norm(Ki)+s],n);
   const relOut=dot([0,1+s],n);
   eq(tag+" tangent invariant",kt,dot(Ko,t));
   eq(tag+" comoving frequency invariant",W,norm(Ko)+s*Ko[1]);
   check(tag+" two propagating branches",disc>0&&B-A*kPlus>0&&B-A*kMinus>0);
   eq(tag+" incident independent root",kPlus,kNi);
   eq(tag+" outgoing independent root",kMinus,kNo);
   check(tag+" incident/outgoing group crossing",relIn>0&&relOut<0);
   eq(tag+" incident group projection",relIn,(1-m)*r/L);
   eq(tag+" outgoing group projection",relOut,-(1-m)/L);
   const outgoingW=r*P,Fz=P/c*(m-r),mechanical=-v*Fz;
   eq(tag+" full action energy ledger",outgoingW+mechanical,P);
   eq(tag+" lossless Doppler work",mechanical,P*(1-r));
   const beta_deg=Math.atan2(-n[1],Math.abs(n[0]))*180/Math.PI;
   const baseMismatch=v*Math.abs(n[1]); // quiescent base normal velocity in moving body frame
   eq(tag+" base-flow normal mismatch",baseMismatch,v*(r-m)/L);
   check(tag+" base flow boundary status", v===0?baseMismatch===0:baseMismatch>0);
   rows.push({label,side,s,v_m_s:v,r,n,t,kt,kNi,kNo,kPlus,kMinus,
    group_in_normal_over_c:relIn,group_out_normal_over_c:relOut,
    normal_tilt_deg:beta_deg,normal_tilt_change_deg:beta_deg-theta_deg/2,
    quiescent_base_normal_mismatch_m_s:baseMismatch,
    ideal_accepted_W:P,ideal_outgoing_W:outgoingW,ideal_wave_mechanical_W:mechanical});
  }
 }
 eq("stall tilt",rows[0].normal_tilt_deg,theta_deg/2);
 eq("stall work",rows[0].ideal_wave_mechanical_W,0);
 eq("symmetry opposite transverse normals",rows[2].n[0],-rows[3].n[0]);
 eq("symmetry equal axial normals",rows[2].n[1],rows[3].n[1]);
 eq("inherited wave mechanical",rows[2].ideal_wave_mechanical_W,0.00008164065032610969);
 const zeroP=0;eq("zero accepted wave power control",zeroP*(1-rows[2].r),0);
 return {scope:"ICARUS-III-006 / THEO independent phase-matching review",
  fixture:{sound_speed_m_s:c,theta_deg,incident_direction_cosine:m,ideal_intercepted_W:P,inherited_optimum_m_s:vOpt,provenance:"Icarus III006 conditional ideal inferred input and synthetic optimum; not measured"},
  rows,checks_total:checks.length,checks_passed:checks.filter(x=>x.pass).length,maxEqualityResidual,checks};
}
console.log(JSON.stringify(review(),null,2));
