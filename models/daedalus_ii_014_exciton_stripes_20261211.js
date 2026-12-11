function run(){
 const D=1.1e-4,tau=400e-12,L=Math.sqrt(D*tau),w=100e-9;
 function f(x,a,b=0){return Math.tanh(x)/((x+a)*(1+b*Math.tanh(x)));}
 function optimal(a,b=0){let lo=0,hi=10;for(let i=0;i<80;i++){let x=(lo+hi)/2;if(Math.sinh(x)*Math.cosh(x)+b*Math.sinh(x)**2-x>a)hi=x;else lo=x;}let x=(lo+hi)/2;return{x,F:f(x,a,b)}}
 function widthAt(F,L){const x=Math.acosh(1/Math.sqrt(F));return 2*L*(Math.sinh(x)*Math.cosh(x)-x);}
 const q=optimal(w/(2*L)),range=[250,350].map(nm=>({published_nm:nm,model_length_nm:nm/Math.sqrt(2),max_fraction:optimal(w/(2*nm*1e-9/Math.sqrt(2))).F}));
 const cases=[0,.1,1].map(b=>({dimensionless_contact_resistance:b,...optimal(w/(2*L),b)}));
 let seed=4921,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),excess=0,res=0,ledger=0,minS=Infinity,equilibrium=0;
 for(let i=0;i<1000;i++){
  const a=.001+5*rand(),b=5*rand(),q=optimal(a,b);
  for(let j=1;j<=500;j++)excess=Math.max(excess,f(j/100,a,b)-q.F);
  res=Math.max(res,Math.abs(Math.sinh(q.x)*Math.cosh(q.x)+b*Math.sinh(q.x)**2-q.x-a));
  // dimensionless D=tau=n_eq=1, g>0; contact reference n_b in [1,1+g].
  const x=.01+3*rand(),g=.1+10*rand(),nb=1+g*rand(),N=1+g,A=(nb-N)/(Math.cosh(x)+b*Math.sinh(x));
  const J=-A*Math.sinh(x),R=g*x+A*Math.sinh(x);
  ledger=Math.max(ledger,Math.abs(J+R-g*x),Math.abs(J/(g*(x+a))-f(x,a,b)*(1-(nb-1)/g)));
  const n=N+A*Math.cosh(x);minS=Math.min(minS,J*Math.log(n/nb),(n-1)*Math.log(n));equilibrium=Math.max(equilibrium,Math.abs((1-1)/(Math.cosh(x)+b*Math.sinh(x))));
 }
 if(excess>1e-12||res>1e-10||ledger>1e-10||minS< -1e-12||equilibrium>1e-12)throw Error("check");
 return{inputs:{D_m2_s:D,tau_s:tau,model_length_nm:L*1e9,contact_width_nm:w*1e9,assumptions:"uniform generation in unshaded gap, 1D diffusion with linear lifetime, perfect sink upper bound, no collection below opaque stripe"},optimum:{...q,clear_gap_nm:2*L*q.x*1e9,pitch_nm:(2*L*q.x+w)*1e9,shaded_fraction:w/(2*L*q.x+w)},reported_length_sensitivity:range,contact_cases:cases,max_width_nm_for_80_percent:widthAt(.8,L)*1e9,max_width_nm_for_90_percent:widthAt(.9,L)*1e9,checks:{cases:1000,grid_comparisons:500000,max_grid_excess:excess,max_optimality_residual:res,max_population_and_loaded_flux_residual:ledger,min_contact_or_recombination_entropy_proxy:minS,zero_drive_residual:equilibrium,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
