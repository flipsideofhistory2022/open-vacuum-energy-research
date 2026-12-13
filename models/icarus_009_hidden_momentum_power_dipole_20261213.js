function calc(){
 const c=299792458, L=1,Q=100,M=100,U=1e6;let checks=0,maxRatio=0;
 function ck(b){if(!b)throw Error("check "+checks);checks++}
 for(let i=1;i<=1024;i++){
  let xs=Array.from({length:8},(_,j)=>L*(.5+.5*Math.sin(i*.723+j*2.13)));
  let p=Array.from({length:4},(_,j)=>1+Math.abs(Math.sin(i*.21+j*1.9)));
  let n=Array.from({length:4},(_,j)=>1+Math.abs(Math.cos(i*.31+j*1.4)));
  let sp=p.reduce((a,b)=>a+b),sn=n.reduce((a,b)=>a+b);
  let q=p.map(x=>Q*x/sp).concat(n.map(x=>-Q*x/sn));
  let net=q.reduce((a,b)=>a+b),D=q.reduce((a,x,j)=>a+x*xs[j],0);
  ck(Math.abs(net)<1e-12*Q);ck(Math.abs(D)<=Q*L*(1+1e-12));
  let shift=3.1*L,D2=q.reduce((a,x,j)=>a+x*(xs[j]+shift),0);
  ck(Math.abs(D-D2)<1e-11*Q*L);maxRatio=Math.max(maxRatio,Math.abs(D)/(Q*L));
 }
 const endpoint=Q*L/c**2;
 const rise=.001,hold=.1,fall=.01,T=rise+hold+fall;
 const smooth=x=>x*x*(3-2*x),ds=x=>6*x*(1-x);
 function integrate(N){let impulse=0,moment=0,area=0,positive=0,negative=0;for(const [ta,tb,kind] of [[0,rise,0],[rise,rise+hold,1],[rise+hold,T,2]]){let dt=(tb-ta)/N;for(let i=0;i<N;i++){let x=(i+.5)/N,t=ta+(tb-ta)*x,P=kind===0?smooth(x):kind===1?1:1-smooth(x),F=kind===0?-ds(x)/rise:kind===1?0:ds(x)/fall;impulse+=F*dt;moment+=(T-t)*F*dt;area+=P*dt;if(F>0)positive+=F*dt;else negative+=F*dt;}}return {impulse,moment,area,positive,negative}}
 let a=integrate(10000),b=integrate(20000);ck(Math.abs(b.impulse)<1e-12);ck(Math.abs(b.moment+b.area)<1e-8);ck(Math.abs(b.area-(hold+(rise+fall)/2))<1e-12);ck(Math.abs(a.moment-b.moment)<1e-8);
 return {c,L_m:L,gross_local_conversion_W:Q,reference_mass_kg:M,stored_energy_J:U,stationary_bound_kg_m_s:endpoint,field_energy_bound_kg_m_s:U/c,minimum_gross_local_conversion_for_saturation_W:c*U/L,photon_force_at_100W_N:Q/c,stationary_bound_divided_by_1ms_N:endpoint/rise,one_way_energy_transfer_shift_m:U*L/(M*c*c),energy_needed_for_1micrometre_shift_J:M*c*c*1e-6/L,switch:{rise_s:rise,hold_s:hold,fall_s:fall,total_s:T,normalized_integrals:b,matter_impulse_N_s:b.impulse*endpoint,matter_positive_impulse_N_s:b.positive*endpoint,matter_negative_impulse_N_s:b.negative*endpoint,matter_first_moment_N_s2:b.moment*endpoint,unjustified_point_mass_displacement_m:b.moment*endpoint/M,peak_rise_force_N:1.5*endpoint/rise,peak_fall_force_N:1.5*endpoint/fall},maxRatio,checks}
}
console.log(JSON.stringify(calc(),null,2));
