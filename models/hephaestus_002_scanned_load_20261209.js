function run(log){
 const R=9000, dv=.002,tol=.01, Rin=1e7;
 const bounds=(v,gap,slope)=>{const d=dv+slope*gap/2;return [Math.max(Math.abs(v)-d,0)**2/(R*(1+tol)),(Math.abs(v)+d)**2/(R*(1-tol))]};
 log("Eight channels, 1 s dwell per channel, 8 s revisit (assumed timing)");
 log(`Meter loading ratio=${R/Rin}; leakage allocation 0.2 mV: ${(0.0002/R*1e9).toFixed(3)} nA; 5 V single-path Riso >= ${(5*R/.0002/1e6).toFixed(1)} Mohm`);
 for(const gap of [8,10,60])for(const s of [.0001,.001,.01]){const d=dv+s*gap/2;const vmin=Math.sqrt(1e-6*R*(1+tol))+d;const vblank=Math.sqrt(.1e-6*R*(1-tol))-d;const [lo,hi]=bounds(.1,gap,s);log(`gap=${gap} s slope=${(s*1000).toFixed(1)} mV/s: required active ${(vmin*1000).toFixed(3)} mV, max control ${(vblank*1000).toFixed(3)} mV; at 100 mV power [${(lo*1e6).toFixed(6)},${(hi*1e6).toFixed(6)}] uW`);}
 let n=0;for(let k=0;k<1000;k++){let v=.02+.00075*k, gap=8,s=.001;let [lo,hi]=bounds(v,gap,s);for(let j=0;j<=100;j++){let delta=(j/100*2-1)*(dv+s*gap/2);let truev=v+delta, resistance=R*(1+tol*(j%2?1:-1)),power=truev**2/resistance;if(power<lo-1e-15||power>hi+1e-15)throw Error("interval failed");n++}}
 log(`${n} synthetic point bounds passed`);
 for(const P of [51.5e-6,5.15e-6,1e-6,.1e-6]){let v=Math.sqrt(P*R),q=v/R*86400,E=P*86400,ex=8.314462618*298.15/.01801528*Math.log(1/.7);log(`001 independent arithmetic: ${(P*1e6).toFixed(3)} uW V=${v.toFixed(6)} Q/day=${q.toFixed(6)} C C4e=${(q*.012011/(4*96485.33212)*1e6).toFixed(6)} mg water=${(E/ex*1e6).toFixed(6)} mg`)}
 for(const v of [0,.02,.095,.215,.681]){let [lo,hi]=bounds(v,0,0);log(`001 static interval ${v.toFixed(3)} V [${(lo*1e6).toFixed(6)},${(hi*1e6).toFixed(6)}] uW`)}
}
run(console.log);
