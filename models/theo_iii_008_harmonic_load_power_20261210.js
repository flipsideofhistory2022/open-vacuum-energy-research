function run(log){
 const f=33,R=5e5,P=.13e-15,I=100e-9,Rh=500;
 const V=Math.sqrt(P*R);
 log(`reported harmonic proxy=${P/1e-15} fW; conditional R=500kohm voltage convention amplitude=${(V*1e6).toFixed(9)} uV, current=${(V/R*1e12).toFixed(9)} pA`);
 log(`heater conditional at 100nA: RMS ${(I*I*Rh/1e-12).toFixed(9)} pW; peak ${(I*I*Rh/2/1e-12).toFixed(9)} pW`);
 log(`proxy / heater, RMS-current case=${(P/(I*I*Rh)*1e6).toFixed(6)} ppm; peak-current case=${(P/(I*I*Rh/2)*1e6).toFixed(6)} ppm`);
 for(const ms of [0,1,5,10]){
  const a=4*Math.PI*f*ms/1000,dc=2*(1+a*a),tot=dc+1;
  log(`tau=${ms} ms; RMS harmonic assumption: DC-only power=${(dc*P/1e-15).toFixed(9)} fW, total AC-heated load power=${(tot*P/1e-15).toFixed(9)} fW; peak harmonic alternative total=${(tot*P/2/1e-15).toFixed(9)} fW`);
 }
 log(`quasistatic identical convention heater-to-load proxy corrected ratio=${(3*P/(I*I*Rh)*1e6).toFixed(6)} ppm (RMS/RMS or peak/peak), conditional not measured`);
 const eta=1-.075/.142;
 log(`illustrative abstract temperatures Carnot=${eta.toFixed(9)}; P_proxy/Carnot=${(P/eta/1e-15).toFixed(9)} fW (only if proxy is actual mean output at constant temperatures; not established)`);
 let seed=187;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let maxerr=0;
 for(let j=0;j<2000;j++){const a=10*u(),m=.1+2*u(),R=1+10*u(),phi=Math.atan(a),b=m/Math.sqrt(1+a*a);let sum=0,sq=0,c=0,s=0;for(let k=0;k<256;k++){const th=2*Math.PI*(k+.5)/256,v=m-b*Math.cos(th-phi);sum+=v;sq+=v*v/R;c+=v*Math.cos(th);s+=v*Math.sin(th);}const mean=sum/256,harm=2*(c*c+s*s)/256**2/R;const exact=(m*m+b*b/2)/R;const err=Math.max(Math.abs(mean-m),Math.abs(sq/256-exact),Math.abs(exact-(3+2*a*a)*harm));maxerr=Math.max(maxerr,err);if(err>1e-11)throw Error("ledger");}
 log(`PASS 2000 quadrature/Parseval/single-pole checks; max normalized-unit absolute error=${maxerr.toExponential(6)}`);
}
run(console.log);
