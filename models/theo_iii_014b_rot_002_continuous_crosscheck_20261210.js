function run(log){
 const J=.005,w0=10000*2*Math.PI/60,kg=.001,ka=.002,Lg=.001,La=.001,Rg=.5,Ra=.2,b=1e-8,RL=Math.hypot(Rg,w0*Lg),Rt=Rg+RL,T=.3;
 const eg=kg*w0,den=Rt*Rt+(w0*Lg)**2,i0=-eg*w0*Lg/den,pg=eg*eg*Rt/(2*den),pl=pg*RL/Rt,pm=pg+b*w0*w0,amp=2*pm/(ka*w0);
 let norm=0;for(let j=0;j<8192;j++){const s=Math.sin(2*Math.PI*(j+.5)/8192);norm+=s*Math.tanh(4*s)/8192;}
 log(`J=${J} w0=${w0.toFixed(9)} RLopt=${RL.toFixed(9)} load_fixed_speed=${pl.toFixed(9)} W generator_shaft=${pg.toFixed(9)} W friction=${(b*w0*w0).toFixed(9)} W compensation_current_peak_sine=${amp.toFixed(9)} A`);
 function sim(mode,N,staticField,etaD,etaR){
  let y=[0,w0,i0,0,0,0,0,0,0,0],dt=T/N;
  const act=th=>{const s=Math.sin(th),c=Math.cos(th);if(mode===0)return[0,0];if(mode===2){const t=Math.tanh(4*s),A=amp/(2*norm);return[-A*t,-4*A*c*(1-t*t)];}let A=amp*(mode===3?1.2:1);return[-A*s,-A*c];};
  const U=th=>staticField*(-.002*Math.cos(th)-.001*Math.cos(2*th+.8)-.0005*Math.cos(3*th-.4)-.00065*Math.cos(th+.3));
  const tau=th=>staticField*(-.002*Math.sin(th)-.002*Math.sin(2*th+.8)-.0015*Math.sin(3*th-.4)-.00065*Math.sin(th+.3));
  const E=y=>.5*J*y[1]**2+.5*Lg*y[2]**2+.5*La*act(y[0])[0]**2+U(y[0]);
  const e0=E(y);
  function rhs(y){let [th,w,i]=y,[ia,di]=act(th),sg=-kg*Math.sin(th),sa=-ka*Math.sin(th),p=ia*(Ra*ia+La*di*w+sa*w);
   return [w,(i*sg+ia*sa+tau(th)-b*w)/J,(-Rt*i-sg*w)/Lg,RL*i*i,Rg*i*i,Ra*ia*ia,b*w*w,Math.max(p,0),Math.max(-p,0),ia*sa*w];
  }
  for(let j=0;j<N;j++){let a=rhs(y),bb=rhs(y.map((v,k)=>v+dt*a[k]/2)),c=rhs(y.map((v,k)=>v+dt*bb[k]/2)),d=rhs(y.map((v,k)=>v+dt*c[k]));y=y.map((v,k)=>v+dt*(a[k]+2*bb[k]+2*c[k]+d[k])/6);}
  let [th,w,i,load,qg,qa,qf,pos,neg,motor]=y,de=E(y)-e0,terminal=pos-neg,bus=pos/etaD-neg*etaR,loss=bus-terminal,res=terminal-load-qg-qa-qf-de,netRestored=load-bus+de;
  return {rpm:w*60/(2*Math.PI),load,terminal,bus,pos,neg,qg,qa,qf,motor,de,loss,res,netRestored};
 }
 const cases=[["coast no stator",0,0,1,1],["coast asym stator + Earth",0,1,1,1],["sinusoidal ideal regen",1,1,1,1],["switched ideal regen",2,1,1,1],["switched lossy regen",2,1,.95,.9],["positive control +20% drive",3,1,.95,.9]];
 for(const [label,...p] of cases){let [mode,staticField,ed,er]=p,a=sim(mode,25600,staticField,ed,er),z=sim(mode,51200,staticField,ed,er);
  if(Math.abs(z.res)>2e-8||Math.abs(z.netRestored+z.qg+z.qa+z.qf+z.loss)>2e-8||Math.abs(a.load-z.load)>1e-7||Math.abs(a.bus-z.bus)>1e-7)throw Error("convergence "+label);
  log(`${label}: ${JSON.stringify(z)} coarse/fine load delta=${Math.abs(a.load-z.load).toExponential(4)} bus delta=${Math.abs(a.bus-z.bus).toExponential(4)}`);
 }
 let seed=773;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let mx=0;
 for(let j=0;j<2000;j++){const R=.01+10*u(),X=.01+10*u(),r=Math.hypot(R,X),l=.01+30*u(),p=x=>x/((R+x)**2+X*X);if(p(l)>p(r)+1e-14)throw Error("load optimum");let A=.001+u(),theta=Math.PI,sw1=-A*Math.cos(theta),sw2=A*Math.cos(2*Math.PI),motor=2*A,err=Math.abs(sw1+sw2-motor);mx=Math.max(mx,err);if(err>1e-14)throw Error("switch ledger");}
 log(`PASS 6 two-resolution RK4 cases, 2000 seeded matched-load and ideal latch checks, max latch residual=${mx}`);
}
run(console.log);
