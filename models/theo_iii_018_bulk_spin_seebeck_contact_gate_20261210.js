function run(log){
 const S=14.8e-9,sigma=2.31e3,kappa=1.87,PF=S*S*sigma,A=1e-4,T=300,DT=10,q=1.5e4;
 log(`PF=${PF.toExponential(12)} W/m/K^2; zT at 300K=${(PF*T/kappa).toExponential(12)} (scalar proxy)`);
 for(const t of [.001,.01,.02]){let d=q*t/kappa,vo=S*q/kappa*.01,R=.01/(sigma*t*.01),P=vo*vo/(4*R);log(`paper Fig5 conditional fixed heat flux t=${t*1e3}mm: deltaT=${d.toFixed(9)} K; Voc=${(vo*1e6).toFixed(9)} uV; R=${R.toFixed(9)} ohm; P=${(P*1e12).toFixed(9)} pW; heat=${q*A} W`);}
 for(const ra of [.001,.01,.1]){let opt=kappa*ra;function p(t){let Q=DT/(ra+t/kappa),d=Q*t/kappa;return {P:PF*A*t*(d/t)**2/4,Q:Q*A,d};}
 let x=p(opt),y=p(.01);log(`hypothetical contacts rA=${ra} m2 K/W deltaTtotal=10 K: t_opt=${(opt*1000).toFixed(6)} mm Pmax=${(x.P*1e15).toFixed(9)} fW heat=${x.Q.toPrecision(9)} W eta=${(x.P/x.Q).toExponential(9)}; 10mm P=${(y.P*1e15).toFixed(9)} fW; deltaTactive=${y.d.toFixed(6)} K`);
 for(const f of [.1,1,10])log(`  t/topt=${f}: normalized P=${(p(f*opt).P/x.P).toFixed(9)}`);
 }
 let seed=1801;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let err=0;
 for(let i=0;i<10000;i++){let ra=10**(-4+4*u()),t=10**(-5+6*u()),d=.01+100*u(),k=.1+10*u(),pf=10**(-14+10*u()),a=10**(-6+5*u());let q=d/(ra+t/k),p=pf*a*t*(q/k)**2/4,star=pf*a*d*d/(16*k*ra),x=t/(k*ra),e=Math.abs(p/star-4*x/(1+x)**2);err=Math.max(err,e);if(e>1e-12||p>star*(1+1e-12)||p<0)throw Error("contact");}
 log(`PASS 10000 thermal contact matching checks; max normalized residual=${err.toExponential(9)}`);
}
run(console.log);
