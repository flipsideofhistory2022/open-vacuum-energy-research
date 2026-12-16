// JANUS-III-016: synthetic normalized single-frequency equivalent-port countermodels.
function run(){
 const H=[0.5,1,2], P=[1.87,4.97,13.3], Pstar=P[1], c=1.5, tol=1e-9;
 const knots=H.map((h,i)=>({a:Math.sqrt(P[i]/Pstar),r:2*h/Math.sqrt(P[i]/Pstar)}));
 const checks=[]; function assert(v,n){if(!v)throw Error(n);checks.push(n);}
 const close=(x,y,t=tol)=>Math.abs(x-y)<=t;
 function R(a){
  if(a<=knots[0].a) return knots[0].r;
  for(let i=1;i<knots.length;i++){const l=knots[i-1],r=knots[i];if(a<=r.a)return l.r+(r.r-l.r)*(a-l.a)/(r.a-l.a);}
  return knots.at(-1).r;
 }
 function Z(a,model){
  const r=R(a);
  return model==="A"?[r,0]:model==="B"?[c,Math.sqrt(r*r-c*c)]:[c,0];
 }
 function solve(F,model){
  let lo=0,hi=F+1;
  for(let i=0;i<80;i++){const a=(lo+hi)/2,[r,x]=Z(a,model);if(a*Math.hypot(r,x)<F)lo=a;else hi=a;}
  const a=F===0?0:(lo+hi)/2,[r,x]=Z(a,model);
  const phi=Math.atan2(x,r),input=Pstar*F*a*Math.cos(phi),out=Pstar*a*a,loss=Pstar*(r-1)*a*a;
  return {a,r,x,phi_deg:phi*180/Math.PI,force:F,load_mW:out,input_port_mW:input,internal_loss_mW:loss,reactive_mvar_equiv:Pstar*F*a*Math.sin(phi),residual_mW:input-out-loss,force_residual:F-a*Math.hypot(r,x)};
 }
 assert(knots.every((k,i)=>k.r>c&&(i===0||k.r>knots[i-1].r)),"monotone positive impedance modulus");
 const rows=H.map((h,i)=>{const A=solve(2*h,"A"),B=solve(2*h,"B");assert(close(A.load_mW,P[i])&&close(B.load_mW,P[i]),`both fit nominal point ${h} Oe`);return {H_reported_Oe:h,reported_mW:P[i],A,B};});
 let maxAgreement=0,maxEnergy=0,maxForce=0,minLoss=Infinity;
 for(let i=0;i<=100;i++){let h=i/50;const a=solve(2*h,"A"),b=solve(2*h,"B");maxAgreement=Math.max(maxAgreement,Math.abs(a.load_mW-b.load_mW));for(const q of [a,b]){maxEnergy=Math.max(maxEnergy,Math.abs(q.residual_mW));maxForce=Math.max(maxForce,Math.abs(q.force_residual));minLoss=Math.min(minLoss,q.internal_loss_mW);}}
 assert(maxAgreement<tol,"101-grid same amplitude response");
 assert(maxEnergy<tol,"101-grid active power closure");
 assert(maxForce<1e-12,"101-grid force closure");
 assert(minLoss>=0,"101-grid passivity");
 assert(solve(0,"A").load_mW===0&&solve(0,"B").load_mW===0,"zero-drive null");
 assert(rows[1].B.phi_deg-rows[1].A.phi_deg>20,"distinct phase predictions");
 const original=rows[1].B, idealRetuned=solve(2,"B_cancel_X");
 const heldRealPowerF=Math.sqrt(original.input_port_mW*c/Pstar),equalReal=solve(heldRealPowerF,"B_cancel_X");
 assert(idealRetuned.a<knots.at(-1).a,"positive control within observed amplitude interval");
 assert(idealRetuned.load_mW>original.load_mW&&idealRetuned.input_port_mW>original.input_port_mW,"same force retuning grows output AND source real draw");
 assert(close(idealRetuned.residual_mW,0)&&close(equalReal.residual_mW,0),"retuned ledger closure");
 assert(close(equalReal.input_port_mW,original.input_port_mW)&&close(equalReal.load_mW,original.load_mW),"equal real source budget gives no load gain");
 return {hypothetical_scale:{Pstar_mW:Pstar,force_per_reported_Oe:2,load_R:1,model_B_R:c},reported_points:{H,P},knots,rows,grid:{n:101,max_agreement_mW:maxAgreement,max_energy_residual_mW:maxEnergy,max_force_residual:maxForce,min_internal_loss_mW:minLoss},control_1Oe:{original,idealRetunedSameForce:idealRetuned,idealRetunedSameRealPower:equalReal,fixed_force_output_gain:idealRetuned.load_mW/original.load_mW-1,fixed_force_input_gain:idealRetuned.input_port_mW/original.input_port_mW-1},checks:checks.length,check_names:checks,status:"PASS_SCOPED_NONIDENTIFIABILITY"};
}
console.log(JSON.stringify(run(),null,2));
