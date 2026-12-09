function run(){
 const qf=72,qn=1000,pf=2,pn=14.8,ef=pf/qf,en=pn/qn,slope=(pn-pf)/(qn-qf);
 const frontier=h=>h<=qf?ef*h:h<qn?pf+slope*(h-qf):pn;
 const out=[`930 K approximate published endpoints: P_F=${pf} uW Q_F=${qf} uW P_N=${pn} uW Q_N=${qn} uW`,`power ratio=${pn/pf}, calculated heat ratio=${qn/qf}`,`radiative efficiency F=${100*ef}% N=${100*en}%`, `additional heat conversion=${100*slope}%`, `equal heat FF power at Q_N=${ef*qn} uW, N/FF=${en/ef}`,`FF area factor needed at Q_N=${qn/qf}`];
 for(const h of [36,72,100,250,500,750,1000,1200])out.push(`heat budget uW=${h}, fixed replicated footprint output uW=${frontier(h)}, area-unconstrained FF uW=${ef*h}`);
 const heater=411800;out.push(`initial heater input FF uW=${heater}, FF P/heater percent=${100*pf/heater}`);
 let seed=2727;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){const x=rand(),y=rand()*(1-x),h=qf*x+qn*y,p=pf*x+pn*y;if(p>frontier(h)+1e-10||p>ef*h+1e-10)throw Error("envelope");const t=rand()*qn;const a=t<=qf?t/qf:1-(t-qf)/(qn-qf),b=t<=qf?0:(t-qf)/(qn-qf);if(Math.abs(a*qf+b*qn-t)>1e-9||Math.abs(a*pf+b*pn-frontier(t))>1e-10)throw Error("attainment")}
 out.push("10000 seeded feasible-allocation and frontier-attainment checks passed.");return out.join("\n")+"\n"
}
console.log(run().trimEnd());
