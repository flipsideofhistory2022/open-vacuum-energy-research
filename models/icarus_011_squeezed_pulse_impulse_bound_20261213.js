function calc(){
 const h=6.62607015e-34,c=299792458,f=5e9,delta=.1,omega=2*Math.PI*f,meanOmega=omega*delta/Math.log((1+delta/2)/(1-delta/2)),E=h*meanOmega/(2*Math.PI);let checks=0;
 function ck(b){if(!b)throw Error("check "+checks);checks++}
 function integ(theta,N){let A=0,B=0;for(let i=0;i<N;i++){let u=-theta/2+(i+.5)*theta/N,z=delta*u/2,s=z===0?1:Math.sin(z)/z,p=delta/(2*Math.PI)*s*s*theta/N;A+=p;B+=p*Math.cos(2*u)}return {A,B}}
 function opt(theta,eta,visibility){const a=integ(theta,20000),b=integ(theta,40000);ck(Math.abs(a.A-b.A)<1e-9&&Math.abs(a.B-b.B)<1e-9);const {A,B}=b,k=visibility*Math.abs(B)/A,r=Math.sqrt(1-k*k),n=k*k/(2*r*(1+r)),neg=eta*A*k*k/(2*(1+r)),at=eta*(A*n-visibility*Math.abs(B)*Math.sqrt(n*(n+1)));ck(Math.abs(at+neg)<1e-12);const J=2*E/c;for(let j=0;j<=100;j++){let n0=n*Math.exp((j-50)/10);ck(eta*(A*n0-visibility*Math.abs(B)*Math.sqrt(n0*(n0+1)))>=-neg-1e-12)}
 return {window_cycles:theta/(2*Math.PI),window_s:theta/omega,A_fraction:A,B_fraction:B,k,eta,visibility,optimal_mean_photons_prepared:n,negative_window_energy_J:-E*neg,negative_window_impulse_Ns:-J*neg,prepared_energy_J:E*n,full_pulse_impulse_Ns:J*eta*n,complement_impulse_Ns:J*(eta*n+neg),negative_to_full_impulse_ratio:neg/(eta*n),n_threshold_for_negative:k*k/(1-k*k)}}
 const rows=[Math.PI/4,Math.PI/2,Math.PI,2*Math.PI].map(t=>opt(t,1,1));const loss=opt(Math.PI/2,.8,.9);let mid=rows[1];
 ck(mid.full_pulse_impulse_Ns>0);ck(Math.abs(mid.negative_window_impulse_Ns+mid.complement_impulse_Ns-mid.full_pulse_impulse_Ns)<1e-48);
 return {f_Hz:f,bandwidth_fraction:delta,energy_per_mean_photon_J:E,rows,loss,checks}
}
console.log(JSON.stringify(calc(),null,2));
