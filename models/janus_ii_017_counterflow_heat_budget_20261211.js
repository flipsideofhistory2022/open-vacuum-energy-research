function run(){
 const check=(v,s)=>{if(!v)throw Error(s)};
 function params(B,K,r,T,D){
  const a=1+r*K,q0=K*D/a,c=T/a,b=D/a,A=1/B+r*T/a;
  const yP=b/(2*A),yEta=b*q0/(A*q0+Math.sqrt(A*A*q0*q0+A*c*b*q0));
  const Q=y=>q0+c*y,P=y=>b*y-A*y*y;
  function continuous(cap){if(cap<q0)return {feasible:false,P:0};const y=Math.min(yP,(cap-q0)/c);return {feasible:true,y,Q:Q(y),P:P(y)};}
  function intermittent(cap){const y= Math.min(yP,Math.max(yEta,(cap-q0)/c));const duty=Math.min(1,cap/Q(y));return {y,duty,Q:duty*Q(y),P:duty*P(y)};}
  return {q0,c,b,A,yP,yEta,Q,P,continuous,intermittent};
 }
 const out=["JANUS-II-017: finite mean heat budget and ideal off-state isolation; normalized synthetic fixture."];
 const a=params(1.18,1,1,1,.01),d=params(1.04,1,1,1,.01);
 out.push(JSON.stringify({uncoupled:{Q0:a.q0,QatMPP:a.Q(a.yP),Pmax:a.P(a.yP),QatBestEfficiency:a.Q(a.yEta),PperHeat:a.P(a.yEta)/a.Q(a.yEta)},drag:{Q0:d.q0,QatMPP:d.Q(d.yP),Pmax:d.P(d.yP),QatBestEfficiency:d.Q(d.yEta),PperHeat:d.P(d.yEta)/d.Q(d.yEta)}}));
 for(const cap of [.0025,.005,.0055,.006,.007,.008])out.push(JSON.stringify({cap,conventionalContinuous:a.continuous(cap),dragContinuous:d.continuous(cap),conventionalIntermittent:a.intermittent(cap),dragIntermittent:d.intermittent(cap)}));
 let seed=1717;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let checks=0,maxErr=0;
 for(let i=0;i<300;i++){
 const B=.2+3*u(),Bdrag=B*(.05+.95*u()),K=.1+2*u(),r=2*u(),T=.5+2*u(),D=.001+.02*u(),p=params(B,K,r,T,D),s=params(Bdrag,K,r,T,D),cap=p.q0*(.05+2*u());
 const z=p.intermittent(cap),w=s.intermittent(cap);
 check(z.P>=w.P-1e-12,"drag dominance");check(z.Q<=cap+1e-12&&z.P>=0,"heat budget");
 check(Math.abs(p.b*p.q0-2*p.A*p.q0*p.yEta-p.A*p.c*p.yEta*p.yEta)<1e-12,"tangent");
 for(let j=0;j<=1000;j++){const y=p.yP*j/1000,q=p.Q(y),power=p.P(y)*Math.min(1,cap/q);check(z.P>=power-1e-12,"grid");checks++;const delta=D-r*q;const entropy=q*D/T**2-p.P(y)/T;const rhs=r*q*q/T**2+K*delta*delta/T**2+y*y/(B*T);maxErr=Math.max(maxErr,Math.abs(entropy-rhs));check(entropy>=-1e-12&&Math.abs(entropy-rhs)<1e-12,"entropy");}
 }
 out.push(`PASS 300 seeded cases, ${checks} load-grid/entropy comparisons, max entropy residual ${maxErr.toExponential(8)}.`);
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
