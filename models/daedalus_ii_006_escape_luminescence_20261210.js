function run(){
 const T=298.15,vt=8.617333262145e-5*T;
 function dark(G,V){const v=V/vt;return G/((1+v)*Math.exp(v)-1);}
 function mpp(G,D){if(!G)return 0;let lo=0,hi=Math.log1p(G/D);for(let i=0;i<85;i++){let m=(lo+hi)/2;if(m+Math.log1p(m)>Math.log1p(G/D))hi=m;else lo=m;}return (lo+hi)/2;}
 function solve(GH,GL,DH,DL,C,f){
  const A=DH-f*C,B=DL;
  if(A<=0||B<=0)throw Error("invalid loss");
  const u0=mpp(GH,DH),v0=mpp(GL,DL),lim=Math.max(mpp(GH,A),mpp(GL,B))+1;
  function values(u,v){const x=Math.expm1(u),y=Math.expm1(v),J=C*(x-y),IH=GH-A*x-J,IL=GL-B*y+J;
    return {VH:u*vt,VL:v*vt,IH,IL,net_transfer_A_m2:J,P:vt*(u*IH+v*IL),coupling_diss_W_m2:vt*(u-v)*J,nonradiative_or_ambient_free_energy_sink_W_m2:vt*(u*A*x+v*B*y),source_chemical_power_W_m2:vt*(u*GH+v*GL)};}
  function grad(u,v,side){const x=Math.expm1(u),y=Math.expm1(v);return side===0?(GH-A*x)/(1+x)-A*u-C*((x-y)/(1+x)+u-v):(GL-B*y)/(1+y)-B*v-C*((y-x)/(1+y)+v-u);}
  function root(other,side){let a=0,b=lim;const g=z=>side===0?grad(z,other,0):grad(other,z,1);if(g(0)<=0)return 0;if(g(b)>=0)throw Error("bound");for(let i=0;i<80;i++){let m=(a+b)/2;if(g(m)>0)a=m;else b=m;}return(a+b)/2;}
  let u=u0,v=v0,iter=0;for(;iter<500;iter++){let a=root(v,0),b=root(a,1);if(Math.max(Math.abs(a-u),Math.abs(b-v))<1e-12){u=a;v=b;break;}u=a;v=b;}
  if(iter===500)throw Error("convergence");
  const q=values(u,v),baseline=vt*(u0*(GH-DH*Math.expm1(u0))+v0*(GL-DL*Math.expm1(v0))),fixed=values(u0,v0).P-baseline, x0=Math.expm1(u0),y0=Math.expm1(v0);
  const fcrit=x0*u0>0?(u0-v0)*(x0-y0)/(u0*x0):null;
  return {...q,baseline_W_m2:baseline,gain_W_m2:q.P-baseline,fixed_gain_W_m2:fixed,baseline_VH:u0*vt,baseline_VL:v0*vt,marginal_escape_fraction:fcrit,iterations:iter+1,gradient_scaled:Math.max(Math.abs(grad(u,v,0))/DH,Math.abs(grad(u,v,1))/DL)};
 }
 const GH=180,GL=180,DH=dark(GH,.95),DL=dark(GL,.6),C=.5*DH;
 const cases=[0,.25,.4,.5,.75,1].map(f=>({escape_fraction:f,...solve(GH,GL,DH,DL,C,f)}));
 let seed=634,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),maxLedger=0,maxFixedError=0,maxNoEscapeGain=0,minGainOverFixed=Infinity,minDiss=Infinity,maxGrad=0,maxGrid=0;
 for(let i=0;i<500;i++){let h=40+200*rand(),l=40+200*rand(),dh=dark(h,.7+.4*rand()),dl=dark(l,.45+.2*rand()),cc=dh*.8*rand(),f=rand(),q=solve(h,l,dh,dl,cc,f),n=solve(h,l,dh,dl,cc,0);
  const x=Math.expm1(q.baseline_VH/vt),y=Math.expm1(q.baseline_VL/vt),pred=cc*(f*q.baseline_VH*x-(q.baseline_VH-q.baseline_VL)*(x-y));
  maxFixedError=Math.max(maxFixedError,Math.abs(q.fixed_gain_W_m2-pred));maxNoEscapeGain=Math.max(maxNoEscapeGain,n.gain_W_m2);minGainOverFixed=Math.min(minGainOverFixed,q.gain_W_m2-q.fixed_gain_W_m2);
  maxLedger=Math.max(maxLedger,Math.abs(q.source_chemical_power_W_m2-q.P-q.coupling_diss_W_m2-q.nonradiative_or_ambient_free_energy_sink_W_m2));minDiss=Math.min(minDiss,q.coupling_diss_W_m2);maxGrad=Math.max(maxGrad,q.gradient_scaled);
  // Independent local grid in terminal voltages around stationary point.
  for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){let H=q.VH+a*.005,L=q.VL+b*.005;if(H<0||L<0)continue;let x=Math.expm1(H/vt),y=Math.expm1(L/vt),J=cc*(x-y),P=H*(h-(dh-f*cc)*x-J)+L*(l-dl*y+J);maxGrid=Math.max(maxGrid,P-q.P);}
 }
 if(maxLedger>1e-9||maxFixedError>1e-9||maxNoEscapeGain>1e-9||minGainOverFixed< -1e-9||minDiss< -1e-12||maxGrad>1e-8||maxGrid>1e-9)throw Error("validation");
 const zero=solve(0,0,DH,DL,C,1);
 return {inputs:{T_K:T,GH_A_m2:GH,GL_A_m2:GL,DH_A_m2:DH,DL_A_m2:DL,coupling_C_A_m2:C},cases,dark_control:zero,checks:{seeded_cases:500,local_grid_points:144500,max_free_energy_ledger_residual_W_m2:maxLedger,max_fixed_gain_error_W_m2:maxFixedError,max_no_escape_gain_W_m2:maxNoEscapeGain,min_gain_above_fixed_W_m2:minGainOverFixed,min_coupling_diss_W_m2:minDiss,max_scaled_gradient:maxGrad,max_grid_excess_W_m2:maxGrid,status:"PASS"}};
}
process.stdout.write(JSON.stringify(run(),null,2)+"\n");
