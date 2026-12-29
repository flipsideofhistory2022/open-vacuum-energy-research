// CODEX-VI-001, independent fixed-parameter numerical review, SI units.
// Executed solveReview in functions.exec (V8); the Node CLI wrapper below is provided for replay, not claimed executed.
function solveReview(input) {
 const T=6.090608845,w=2*Math.PI/T,g=9.80665,m=5,C=45*.44704,R=30,W=25*.44704,V0=97.46909778*.44704;
 const rows=[];
 for (const {width_m:d,parameters:[h0,a,b,Q],net_W} of input.cases) for (const N of [512,2048,8192]) {
  const dt=T/N; let y=[h0,0,0,0,0,0,0],peakN=0,peakCL=0,minH=Infinity,maxPowerResidual=0,maxNormalDot=0,minDiscriminant=Infinity;
  function rhs(t,h,record=false) {
   const u=w*t,z=10*Math.sin(u),v=10*w*Math.cos(u),G=g-w*w*z,k=d===0?0:2*Math.atanh(.8)/d;
   const r=Math.tanh(k*z),U=W*(1+r)/2,B=W*k*(1-r*r)*v/2,theta=Math.PI+u+a*Math.sin(u)+b*Math.cos(u),x=Math.cos(theta),s=Math.sin(theta),rate=w*(1+a*Math.cos(u)-b*Math.sin(u)),V=Math.hypot(h,v),lat=h*rate-B*s;
   // Exact quadratic for P = D*V. Lift component normal to V in the vertical plane is J + K*P.
   const J=G*V/h+Q*v/(m*h*V),K=v/(m*h*V),A=m*g*V/(2*R),H=A*C*C/(V*V*g*g);
   const qa=H*K*K,qb=1-2*H*J*K,qc=A*(V/C)**2+H*(lat*lat+J*J),disc=qb*qb-4*qa*qc;
   if(!(h>0&&qb>0&&disc>0)) throw Error("nonphysical or ambiguous branch");
   const P=2*qc/(qb+Math.sqrt(disc)); // continuous low-drag quadratic root
   const Aheading=-((P+Q)/m+G*v)/h,dh=Aheading-B*x;
   const tang=(h*Aheading+v*G)/V;
   const liftH=Aheading-tang*h/V,liftV=G-tang*v/V;
   const n=Math.hypot(liftH,lat,liftV)/g,cl=n*(C/V)**2;
   const check=A*((V/C)**2+(n*C/V)**2);
   maxPowerResidual=Math.max(maxPowerResidual,Math.abs(P-check));
   maxNormalDot=Math.max(maxNormalDot,Math.abs(liftH*h+liftV*v));
   minDiscriminant=Math.min(minDiscriminant,disc);
   if(record){peakN=Math.max(peakN,n);peakCL=Math.max(peakCL,cl);minH=Math.min(minH,h)}
   return [dh,h*x+U,h*s,V,-m*h*x*B,P,cl];
  }
  const add=(v,ks,cs)=>v.map((p,j)=>p+dt*ks.reduce((s,k,i)=>s+cs[i]*k[j],0));
  for(let i=0;i<N;i++){
   let t=i*dt,k1=rhs(t,y[0],true);
   let k2=rhs(t+dt/3,add(y,[k1],[1/3])[0]);
   let k3=rhs(t+2*dt/3,add(y,[k1,k2],[-1/3,1])[0]);
   let k4=rhs(t+dt,add(y,[k1,k2,k3],[1,-1,1])[0]);
   y=add(y,[k1,k2,k3,k4],[1/8,3/8,3/8,1/8]);
  }
  const [h,X,Y,L,windJ,dragJ,clInt]=y,wind=windJ/T,drag=dragJ/T,eq=.7*(wind-drag)-1;
  const deltaE=.5*m*(h*h-h0*h0);
  const row={width_m:d,N,net_equivalent_W:eq,mean_wind_W:wind,mean_drag_W:drag,Q_W:Q,closure_X_m:X,closure_Y_m:Y,closure_h_ms:h-h0,mean_V_error_ms:L/T-V0,energy_residual_W:wind-drag-Q-deltaE/T,mean_CL_ratio:clInt/T,peak_CL_ratio:peakCL,peak_lift_weights:peakN,min_horizontal_ms:minH,max_drag_root_residual_W:maxPowerResidual,max_lift_velocity_dot_m2s3:maxNormalDot,min_drag_discriminant:minDiscriminant,delta_from_published_W:eq-net_W};
  if(!(Math.max(Math.abs(X),Math.abs(Y),Math.abs(h-h0),Math.abs(L/T-V0))<1e-5&&Math.abs(row.energy_residual_W)<1e-5&&Math.abs(eq-net_W)<1e-5&&maxPowerResidual<1e-8&&maxNormalDot<1e-9&&peakN<10&&clInt/T<=1&&minH>0&&(d?eq>100:eq<0)))throw Error("acceptance failed "+JSON.stringify(row));
  rows.push(row);
 }
 return {rows,assertions:"all numerical checks passed",notes:"negative signed equivalent is not motor consumption; peak grid samples are not rigorous continuous maxima"};
}
if (typeof require === "function" && require.main === module) {
 const fs = require("node:fs");
 const input=JSON.parse(fs.readFileSync(process.argv[2] || "results/icarus_ii_046_soaring_loop_20261220.json","utf8"));
 console.log(JSON.stringify(solveReview(input),null,2));
}
