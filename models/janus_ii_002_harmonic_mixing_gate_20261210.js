function run(){
 const G=1/280,b=300,a=.001,e=2e-6;
 function ck(x,m){if(!x)throw Error(m)}
 function solve(R,A,B,phi,n=4096){
  const m2=(A*A+B*B)/2,m3=.75*A*A*B*Math.cos(phi),K=G+1/R+3*b*m2;
  let lo=-A-B,hi=A+B;
  for(let k=0;k<100;k++){let d=(lo+hi)/2;if(K*d+b*d**3+b*m3>0)hi=d;else lo=d}
  const d=(lo+hi)/2,P=d*d/R;let heat=0,ac=0,I=0,s2=0,s3=0;
  for(let k=0;k<n;k++){let t=2*Math.PI*k/n,u=A*Math.cos(t)+B*Math.cos(2*t+phi),v=d+u,i=G*v+b*v**3;heat+=v*i/n;ac+=u*i/n;I+=i/n;s2+=u*u/n;s3+=u**3/n;ck(v*i>=0,"passive")}
  ck(Math.abs(I+d/R)<1e-16&&Math.abs(ac-heat-P)<1e-19,"ledger");
  ck(Math.abs(s2-m2)<1e-18&&Math.abs(s3-m3)<1e-21,"moments");
  ck(Math.abs(d)<=Math.abs(b*m3)/K+1e-18,"bound");
  return {d,P,lower:Math.max(Math.abs(d)-e,0)**2/(R*1.001),ac,heat};
 }
 const out=["JANUS-II-002 synthetic odd cubic resistor, G=1/280 S, b=300 A/V^3. Not measured.","phase_deg,R_ohm,DC_uV,DC_pW,guardband_pW,AC_input_nW,heat_nW"];
 for(const R of [680,2200]){
  for(const p of [0,30,60,90,120,150,180]){let q=solve(R,a,a,p*Math.PI/180),r=solve(R,a,a,p*Math.PI/180,8192);ck(Math.abs(q.ac-r.ac)<1e-19,"quadrature");out.push([p,R,q.d*1e6,q.P*1e12,q.lower*1e12,q.ac*1e9,q.heat*1e9].map(v=>v.toFixed(9)).join(","))}
  const x=solve(R,Math.SQRT2*a,0,0),y=solve(R,0,Math.SQRT2*a,0),z=solve(R,a,a,0),w=solve(R,a,a,Math.PI);
  ck(Math.abs(x.d)<1e-18&&Math.abs(y.d)<1e-18&&Math.abs(z.d+w.d)<1e-18&&z.lower>=.5e-12,"controls");
  out.push(`R=${R}: equal-RMS individual tone nulls, opposite sign at phase pi, threshold magnitude passed at selected phase.`);
 }
 let seed=202;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let i=0;i<400;i++)solve(100+4000*rand(),.002*rand(),.002*rand(),2*Math.PI*rand(),128);
 out.push("400 seeded cases and 14 dual-resolution phase/load examples passed.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
