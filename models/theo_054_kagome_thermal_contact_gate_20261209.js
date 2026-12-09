function run(log){
 const T=300,D=20,rt=.001,pf=.00082,z0=.0115,k=pf*T/z0;
 const phi=z=>z/(4*(1+Math.sqrt(1+z))**2);
 const pow=(z,x)=>D*D/(T*rt)*z*x/(4*(1+x)*(1+(1+z)*x));
 const opt=z=>1/Math.sqrt(1+z);
 log(`PF=${pf} W/(m K^2), zT=${z0}, inferred effective kappa=${k.toFixed(6)} W/(m K) conditional on matching definitions`);
 log("zT | optimum dimensionless thermal conductance | optimized gross W/m2 | ratio to kagome | required kagome contact resistance relative to comparator");
 for(const z of [z0,.05,.2,.5,1,2])log([z,opt(z).toFixed(6),pow(z,opt(z)).toFixed(6),(phi(z)/phi(z0)).toFixed(6),(phi(z0)/phi(z)).toFixed(8)].join(" | "));
 log("Thickness mm | x | matched output W/m2 | fraction of optimized");
 for(const l of [.1,.5,1,2,5,10,20,50,100]){const x=rt*k/(l/1000),p=pow(z0,x);log([l,x.toFixed(6),p.toFixed(6),(p/pow(z0,opt(z0))).toFixed(6)].join(" | "))}
 log(`optimum thickness ${(1000*rt*k/opt(z0)).toFixed(6)} mm`);
 for(const z of [.05,.2,1])log(`target zT=${z}: kappa at fixed PF ${(pf*T/z).toFixed(6)} W/mK; required conductivity reduction ${(100*(1-z0/z)).toFixed(4)}%`);
 let seed=54;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){
  const z=.0001+3*u(),K=.1+100*u(),R=.1+20*u(),rth=.001+.1*u(),t=250+100*u(),dt=1+30*u(),S=Math.sqrt(z*R*K/t),x=K*rth,Re=R+S*S*t*rth/(1+x),Ve=S*dt/(1+x),I=Ve/(2*Re),d=(dt-rth*S*t*I)/(1+x),q=K*d+S*t*I,V=S*d-R*I,P=V*I,expected=z*K*dt*dt/(4*t*(1+x)*(1+(1+z)*x));
  if(Math.abs(P-expected)>1e-10*Math.max(1,P)||Math.abs(V-Re*I)>1e-9||Math.abs(dt-d-rth*q)>1e-9||P<0|| (K*d*d/t**2+R*I*I/t)<0||pow(z,x)>pow(z,opt(z))+1e-12)throw Error("check");
 }
 log("PASS 10000 linear coupled transport, load-match, entropy and geometry optimum checks");
}
run(console.log);
