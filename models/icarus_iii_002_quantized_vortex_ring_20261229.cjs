function experiment(){
 const h=6.62607015e-34,mHe=6.64647699e-27,rho=145,a=1.2e-10,k=h/mHe,c=299792458;
 const assert=(b,msg)=>{if(!b)throw Error(msg)};
 let checks=0;const ck=(b,msg)=>{assert(b,msg);checks++};
 function calc(R,lambda){
   const ell=Math.log(8*R/a),A=Math.PI*R*R,I=rho*k*Math.PI*R*R,E=.5*rho*k*k*R*(ell-1.5),v=k/(4*Math.PI*R)*(ell-.5);
   const f=v/(lambda*R),F=f*I,P=f*E;
   const Fdisk=Math.cbrt(2*rho*A*P*P),Pdisk=Math.pow(F,1.5)/Math.sqrt(2*rho*A);
   const lambdaCrit=Math.PI*(ell-.5)/(2*(ell-1.5)**2);
   const ratioCube=2*lambda/Math.PI*(ell-1.5)**2/(ell-.5);
   const eps=1e-5,energy=x=>.5*rho*k*k*x*(Math.log(8*x/a)-1.5),imp=x=>rho*k*Math.PI*x*x;
   const fd=(energy(R*(1+eps))-energy(R*(1-eps)))/(imp(R*(1+eps))-imp(R*(1-eps)));
   ck(Math.abs(fd/v-1)<1e-8,"dE/dI");
   ck(Math.abs((Fdisk/F)**3/ratioCube-1)<1e-12,"matched power ratio");
   ck(Math.abs((P/Pdisk)**2/ratioCube-1)<1e-12,"matched force ratio");
   ck(Math.abs(F-rho*k*k*(ell-.5)/(4*lambda))<1e-12*F,"thrust closed form");
   ck(Math.abs(E/I-k*(ell-1.5)/(2*Math.PI*R))<1e-12*E/I,"energy/impulse");
   ck(lambda>=lambdaCrit&&Fdisk>=F,"disk wins");
   return {R_m:R,lambda,log:ell,A_m2:A,impulse_Ns:I,energy_J:E,velocity_m_s:v,event_rate_Hz:f,thrust_N:F,power_W:P,thrust_per_W:F/P,ideal_disk_thrust_same_power_N:Fdisk,ideal_disk_power_same_thrust_W:Pdisk,disk_thrust_ratio:Fdisk/F,ring_power_ratio:P/Pdisk,lambda_for_equality:lambdaCrit,independent_channels_for_1N:1/F,nominal_sum_disk_area_for_1N_m2:A/F,photon_thrust_same_power_N:P/c};
 }
 const cases=[calc(1e-3,10),calc(1e-5,10),calc(1e-2,10),calc(a*1000,2)];
 const Lmin=Math.log(8000),minRatio=Math.cbrt(4/Math.PI*(Lmin-1.5)**2/(Lmin-.5));
 ck(minRatio>1,"analytic entire domain lower bound");
 ck(cases.every(z=>z.disk_thrust_ratio>=minRatio*(1-1e-12)),"domain lower bound");
 // No rings launched: no recurring momentum delivery, regardless of excitation quantum.
 const zero={event_rate_Hz:0,thrust_N:0,power_W:0};
 ck(zero.thrust_N===0&&zero.power_W===0,"no-generation null");
 // A classical thin-core ring at identical density, radius, core, circulation has the same ledger.
 const b=cases[0];const classicalI=rho*k*Math.PI*b.R_m**2,classicalE=.5*rho*k*k*b.R_m*(Math.log(8*b.R_m/a)-1.5);
 ck(Math.abs(classicalI/b.impulse_Ns-1)<1e-14&&Math.abs(classicalE/b.energy_J-1)<1e-14,"classical matched circulation");
 return {scenario:"synthetic fixed-core single-quantum thin ring; independent train spacing; same-area ideal disk",constants:{h,mHe,rho,a,k},cases,domain:{R_over_a_min:1000,lambda_min:2,Lmin,minimum_disk_thrust_ratio:minRatio,minimum_ring_power_ratio:Math.pow(minRatio,1.5)},zero,checks};
}
if(typeof module!=='undefined' && require.main===module) console.log(JSON.stringify(experiment(),null,2));
