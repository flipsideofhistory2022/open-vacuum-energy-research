/* DAEDALUS-006: node models/daedalus_006_rc_rotor_20261209.js */
function run(){
 const out=[],log=(...x)=>out.push(x.join(" ")),fmt=x=>x.toPrecision(8),KB=1.380649e-23,rate=1e6;
 function geom(t){const d=.3*Math.cos(t),c=.35-.2*Math.sin(t);return [d,c,-.3*Math.sin(t),-.2*Math.cos(t)];}
 function qs(t,H,C){const [d,c,dp,cp]=geom(t),D=(H-C)/2,B=(H+C)/2,s=(B-d*D)/(1-d*d-c*c);return [s+D-d*s,s-D+d*s,-c*s];}
 function sim(w,H=350,C=300,refine=1){
  const period=2*Math.PI/w,N=Math.ceil(Math.max(2048,period*16)*refine),dt=period/N;
  let v=[...qs(0,H,C),0,0,0];
  function rhs(t,v){const [d,c,dp,cp]=geom(w*t),a=1+d,b=1-d,[x,y,z]=v;
   return [2*(H-a*x-c*z),2*(C-b*y-c*z),-2*z-c*(x+y),
   -.5*w*(dp*(x-y)+2*cp*z),H*a-(a*a*x+2*a*c*z+c*c*y),C*b-(b*b*y+2*b*c*z+c*c*x)];
  }
  function add(x,y,s){return x.map((v,i)=>v+s*y[i]);}
  for(let k=0;k<3;k++){v[3]=v[4]=v[5]=0;for(let i=0;i<N;i++){let t=i*dt,a=rhs(t,v),b=rhs(t+dt/2,add(v,a,dt/2)),c=rhs(t+dt/2,add(v,b,dt/2)),d=rhs(t+dt,add(v,c,dt));v=v.map((x,j)=>x+dt*(a[j]+2*b[j]+2*c[j]+d[j])/6);}}
  let [,,,W,Qh,Qc]=v;return {W,Qh,Qc,P:W/period,eta:W/Qh,S:-Qh/H-Qc/C,err:Math.abs(Qh+Qc-W),N};
 }
 let qsW=0,mincap=Infinity,torques=[];for(let i=0;i<16384;i++){let t=2*Math.PI*(i+.5)/16384,[d,c,dp,cp]=geom(t),[x,y,z]=qs(t,350,300);let tau=-.5*(dp*(x-y)+2*cp*z);qsW+=tau*2*Math.PI/16384;torques.push(tau);mincap=Math.min(mincap,(1-Math.abs(d)-c)/(1-d*d-c*c));}
 log("quasistatic_work_kB_K",fmt(qsW),"minimum_ground_cap_over_C0",fmt(mincap),"single_torque_min",fmt(Math.min(...torques)));
 for(const n of [2,3,4,6,8]){let min=Infinity,max=-Infinity;for(let i=0;i<16384;i++){let t=0;for(let k=0;k<n;k++){const j=(i+Math.round(k*16384/n))%16384;t+=torques[j]/n;}min=Math.min(min,t);max=Math.max(max,t);}log("phase_units",n,"mean_torque_min_K",fmt(min),"max",fmt(max));}
 let best=null,err=0;
 for(const w of [.001,.003,.01,.02,.03,.04,.05,.06,.08,.1,.15,.2,.3,.5,1]){
  const z=sim(w);err=Math.max(err,z.err);if(!best||z.P>best.P)best={w,...z};log("omega_RC",w,"work_kB_K",fmt(z.W),"hot_kB_K",fmt(z.Qh),"power_W",fmt(z.P*KB*rate),"eta_pct",fmt(100*z.eta),"entropy_kB",fmt(z.S),"positive_work",z.W>0);
  if(z.S < -1e-7||z.err>1e-5||z.W>z.Qh*(1-300/350)+1e-7)throw Error("ledger");
 }
 log("sampled_best",best.w,"power_W",fmt(best.P*KB*rate),"work_J",fmt(best.W*KB),"eta_pct",fmt(best.eta*100),"max_drag_Js",fmt(best.P*KB/(best.w*best.w*rate)));
 for(const w of [.003,.02,.08,.3,1]){let a=sim(w),b=sim(w,350,300,2),eq=sim(w,325,325);if(Math.abs(a.W-b.W)>1e-5||eq.W>1e-8||eq.S< -1e-7)throw Error("check");log("refinement",w,"abs_work_error_K",fmt(Math.abs(a.W-b.W)),"equal_T_work_K",fmt(eq.W));}
 log("max_first_law_abs_kB_K",fmt(err));
 return out.join("\n")+"\n";
}
process.stdout.write(run());
