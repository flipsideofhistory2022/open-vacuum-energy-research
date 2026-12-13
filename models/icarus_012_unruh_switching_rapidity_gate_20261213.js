function calc(){
 const c=299792458,k=1.380649e-23,h=6.62607015e-34,hbar=h/(2*Math.PI),x=Math.log(11),q=1.8213863677184494,rt=Math.exp(-x);let checks=0;
 function ck(ok){if(!ok)throw Error("check "+checks);checks++}
 function r(x){if(Math.abs(x)<1e-5)return 1-x/2+x*x/12-x**4/720;if(x>700)return 0;return x/Math.expm1(x)}
 function avg(s,N){let a=0,b=0,base=0,norm=0;let dz=20/N;for(let i=0;i<N;i++){let z=-10+(i+.5)*dz,w=Math.exp(-z*z)*dz/Math.sqrt(Math.PI);let y=x+z/s;a+=w*r(y);b+=w*r(-y);base+=w*Math.max(0,-y);norm+=w}a/=norm;b/=norm;base/=norm;return {up:a,down:b,ratio:a/b,relative_ratio_bias:a/b/rt-1,apparent_occupation:a/x,matched_inertial_switch_up:base,excess_up:a-base}}
 function row(s){let a=avg(s,20000),b=avg(s,40000);ck(Math.abs(a.up-b.up)<1e-10);ck(Math.abs(b.down-b.up-x)<1e-10);ck(b.up>=r(x)-1e-12);ck(b.excess_up>=0);let span=4*Math.PI*q*s,gamma=Math.cosh(span/2);return {sigma_over_beta_time:s,...b,rapidity_span_99pct:span,min_peak_gamma_99pct:gamma,min_peak_kinetic_J_per_kg:(gamma-1)*c*c}}
 let lo=.01,hi=20;for(let i=0;i<45;i++){let m=(lo+hi)/2;if(avg(m,10000).relative_ratio_bias>.01)lo=m;else hi=m}
 const threshold=row(hi);ck(Math.abs(threshold.relative_ratio_bias-.01)<1e-9);
 const rows=[.1,.25,.5,1,2,4,8].map(row);for(let i=1;i<rows.length;i++)ck(rows[i].relative_ratio_bias<rows[i-1].relative_ratio_bias);
 const f=1e9,omega=2*Math.PI*f,a=2*Math.PI*c*omega/x,T=h*f/(k*x),beta=x/omega,sigma=threshold.sigma_over_beta_time*beta;
 return {model:"3+1D massless scalar linear UDW, eternal rectilinear acceleration, real Gaussian switching, first-order response",x,stationary_ratio:rt,stationary_occupation:.1,criterion_relative_ratio_bias:.01,rows,threshold,example:{gap_Hz:f,acceleration_m_s2:a,Unruh_temperature_K:T,beta_time_s:beta,sigma_s:sigma,central_99pct_duration_s:2*q*sigma,kinetic_J_per_kg:threshold.min_peak_kinetic_J_per_kg},checks}
}
console.log(JSON.stringify(calc(),null,2));
