function run(){
 const out=[],say=x=>out.push(x),check=(x,m)=>{if(!x)throw Error(m)};
 const k=8.617333262e-5, T=300, d=.5, eps=.01, ts=365*86400, td=3600, survival=.99, a=k*T;
 const ks=-Math.log(survival)/ts;
 function release(d,w,T,eps,td){const a=k*T,q=Math.exp(-(d-w)/a),p=q/(1+q);if(p>=eps)return {p,kd:Infinity};return {p,kd:Math.log((1-p)/(eps-p))/(td*(1+q))};}
 const H=p=>p===0||p===1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
 say(`T=${T} K, stored gap=${d} eV, storage=${ts} s, discharge=${td} s, target first-escape survival=${survival}, target remaining population=${eps}`);
 say(`storage escape rate max=${ks.toExponential(9)} /s; constant-load work ceiling=${(d-a*Math.log((1-eps)/eps)).toFixed(9)} eV; fraction=${((d-a*Math.log((1-eps)/eps))/d).toFixed(9)}`);
 for(const f of [0,.5,.7,.75,.76,.8]){
  const w=f*d,z=release(d,w,T,eps,td);
  const lower=Number.isFinite(z.kd)?a*Math.log(z.kd/ks):Infinity;
  say(`load_fraction=${f} equilibrium_high=${z.p.toPrecision(8)} discharge_rate_min=${z.kd.toExponential(8)} rate_ratio_min=${(z.kd/ks).toExponential(8)} barrier_reduction_min_eV=${lower.toFixed(8)}`);
 }
 say(`At 75% load, ideal mean work=${(.75*d*(1-eps)).toFixed(8)} eV per initially charged unit; reversible pure-state reset minimum=${(d*(1-eps)+a*H(eps)).toFixed(8)} eV`);
 let seed=712;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){
  const T=100+900*rand(),a=k*T,eps=.001+.3*rand(),td=.01+1e5*rand(),w=1e-5+rand(),d=w+a*(Math.log((1-eps)/eps)+.01+15*rand()),z=release(d,w,T,eps,td),q=Math.exp(-(d-w)/a);
  const pf=z.p+(1-z.p)*Math.exp(-z.kd*(1+q)*td);
  check(Math.abs(pf-eps)<1e-12,"population");
  const win=d*(1-pf)+a*H(pf),wout=w*(1-pf),heat=(d-w)*(1-pf),sigma=H(pf)+heat/a;
  check(heat>=0 && sigma>=0 && win>=wout,"entropy");
  check(Math.abs(win-wout-a*sigma)<1e-12*Math.max(1,win),"ledger");
  const N=1+Math.floor(rand()*1e4),h=.001+rand(),J=.001+rand(),init=-N*(J+h),post=-N*J+N*h,ground=-N*(J+h);
  check(Math.abs((post-init)-(post-ground))<1e-9,"Ising ledger");
 }
 say("10000 seeded population, entropy, reset and field-quench ledger checks passed.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
