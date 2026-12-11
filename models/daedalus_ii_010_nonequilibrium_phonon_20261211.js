function run(){
 const k=8.617333262145e-5, e=.092,Tl=350,Tc=300,x=.1;
 const n=(E,T)=>1/Math.expm1(E/(k*T));
 function state(E,Tl,Tc,x,h,w){
  const n0=n(E,Tl),nu=n0+x,q=Math.exp(-(E-w)/(k*Tc)),a=-Math.expm1(-(E-w)/(k*Tc)),nl=q/a;
  const N=(nu+h*q)/(1+h*a),J=h*(a*N-q),L=N-n0;
  const eta=1-Tc/Tl,heat=E*x,W=w*J,Ql=E*L,Qc=(E-w)*J,baseline=eta*heat,hybrid=W+eta*Ql,modeT=E/(k*Math.log1p(1/N));
  return {h,w,N,J,L,heat,W,Ql,Qc,baseline,hybrid,increment:(w-E*eta)*J,modeT,entropy_lattice:L*E*(1/Tl-1/modeT)/k,entropy_receiver:J*((E-w)/Tc-E/modeT)/k,frac_captured:J/x};
 }
 function opt(E,Tl,Tc,x,h,N=400){
  const lo=E*(1-Tc/Tl),hi=E-k*Tc*Math.log1p(1/(n(E,Tl)+x));let best=state(E,Tl,Tc,x,h,lo);
  for(let j=1;j<=N;j++){const q=state(E,Tl,Tc,x,h,lo+(hi-lo)*j/N);if(q.increment>best.increment)best=q;}
  let step=(hi-lo)/N;for(let i=0;i<9;i++){const w=best.w;for(let j=-5;j<=5;j++){let v=w+j*step/5;if(v>=lo&&v<=hi){const q=state(E,Tl,Tc,x,h,v);if(q.increment>best.increment)best=q;}}step/=5;}
  return best;
 }
 const cases=[.1,1,10].map(h=>opt(e,Tl,Tc,x,h)),best=cases[1],n0=n(e,Tl),q0=Math.exp(-e/(k*Tl)),capture50_h=1/(1-q0);
 // Infinite-receiver bound: J <= gamma*(n0+x - n_load), so max over w.
 const upper=opt(e,Tl,Tc,x,1e8);
 let seed=1937,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),er=0,inc=0,occ=0,grid=0,minS=Infinity,maxUpper=0;
 for(let i=0;i<1000;i++){
  const tc=200+200*rand(),tl=tc+1+100*rand(),E=.02+.13*rand(),x=.01+.4*rand(),h=.02+10*rand(),lo=E*(1-tc/tl),hi=E-k*tc*Math.log1p(1/(n(E,tl)+x)),w=lo+(hi-lo)*rand(),q=state(E,tl,tc,x,h,w),o=opt(E,tl,tc,x,h,80);
  er=Math.max(er,Math.abs(q.heat-q.W-q.Ql-q.Qc));inc=Math.max(inc,Math.abs(q.hybrid-q.baseline-q.increment));occ=Math.max(occ,Math.abs(q.J+q.L-x));minS=Math.min(minS,q.entropy_lattice,q.entropy_receiver);
  const nu=n(E,tl)+x,nl=1/Math.expm1((E-w)/(k*tc));maxUpper=Math.max(maxUpper,q.J-(nu-nl));
  for(let j=0;j<=200;j++)grid=Math.max(grid,state(E,tl,tc,x,h,lo+(hi-lo)*j/200).increment-o.increment);
 }
 const nullState=state(e,Tl,Tc,0,1,e*(1-Tc/Tl));
 if(Math.max(er,inc,occ,grid,maxUpper)>1e-10||minS< -1e-10||Math.abs(nullState.J)>1e-12)throw Error("validation");
 return {inputs:{phonon_eV:e,lattice_K:Tl,cold_K:Tc,unloaded_excess_occupation:x,assumed_fixed_generation_per_relaxation_time:x,units:"all power eV per mode per intrinsic relaxation time; no mode count or total pump calibration"},unloaded_occupation:n0+x,unloaded_mode_K:e/(k*Math.log1p(1/(n0+x))),cases,infinite_rate_proxy:upper,minimum_h_over_gamma_for_half_capture_at_thermal_work_floor:capture50_h,minimum_rate_THz_using_reported_lifetime_range:[capture50_h/.8,capture50_h/.15],nullState,checks:{cases:1000,load_grid_comparisons:201000,max_energy_residual:er,max_increment_identity_error:inc,max_occupation_balance_error:occ,max_grid_excess:grid,min_channel_entropy:minS,max_upper_bound_excess:maxUpper,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
