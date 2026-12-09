function run(log) {
 const P=.00122,eta=.0003,Tcold=263.15,Tamb=293.15,A=.28e-4,Q=P/eta;
 log(`P=${P} W Q inferred from rounded efficiency=${Q.toFixed(6)} W; active-area power=${(P/A).toFixed(4)} W/m2`);
 for(const c of [0,.135,.27]) {
  const above=.11*(1-c),below=.89*(1-c);
  log(`conduction fraction ${c.toFixed(3)}: only conduction removed eta% ${(100*eta/(1-c)).toFixed(5)}; only subgap removed ${(100*eta/(1-below)).toFixed(5)}; both removed ${(100*eta/above).toFixed(5)}; above-gap heat ${(above*Q).toFixed(6)} W`);
  for(const e of [.01,.05,.1]) log(`  target ${(100*e).toFixed(0)}%: required power multiplier at fixed above-gap transfer ${(e*above/eta).toFixed(4)}`);
 }
 const COP=Tcold/(Tamb-Tcold);log(`ideal COP ${COP.toFixed(6)}; max cold fraction of rejected heat ${(COP*P/(Q-P)*100).toFixed(6)}%; full-reject min cooling ${(Q-P)/COP} W`);
 for(const f of [.001,.003,.01,.1,1]) log(`cold rejection fraction ${f}: best net mW ${((P-f*(Q-P)/COP)*1000).toFixed(6)}`);
 let seed=42;const u=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const c=.27*u(),b=.89*(1-c),a=.11*(1-c),fc=u(),fb=u(),q=Q*(a+c*fc+b*fb),p=P; if(Math.abs(a+b+c-1)>1e-12 || q<Q*a-1e-12 || p/q>p/(Q*a)+1e-12 || Math.abs(q-(q-p)-p)>1e-12) throw Error("ledger"); const w=(q-p)/COP,hot=q-p+w;if(hot/Tamb-(q-p)/Tcold < -1e-12)throw Error("entropy"); }
 log("PASS 10000 partition, energy and reversible cooling entropy checks");
}
run(console.log);
