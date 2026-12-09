function main(){
 const k=2*Math.sqrt(2*9.1093837139e-31*1.602176634e-19)/1.054571817e-34*1e-9;
 const out=["VULCAN-003 bounded roughness screen; illustrative WKB products (mass ratio * barrier eV)","mphi | beta nm^-1 | uniform shift for 50x nm | symmetric roughness half-range for 50x nm | max ratio at +/-0.35 nm | pairwise tol for <=10% thickness-only ratio nm | min shift at area ratio 26/14 nm"];
 for(const p of [.04,.1,.25,.5,1,2]){const b=k*Math.sqrt(p);out.push([p,b,Math.log(50)/b,Math.acosh(50)/b,Math.cosh(b*.35),Math.log(1.1)/b,Math.log(50/(26/14))/b].map(v=>v.toFixed(6)).join(" | "))}
 const b=k,mu=2.3;out.push("Illustrative beta at mphi=1: thin-patch area fraction | minimum thinning (nm), same mean and two thicknesses | thickening (nm) | ratio");
 for(const f of [.01,.05,.1,.25,.5]){const ratio=d=>f*Math.exp(b*d)+(1-f)*Math.exp(-b*f*d/(1-f));let lo=0,hi=mu;if(ratio(hi)<50)throw Error("no root");for(let i=0;i<80;i++){let m=(lo+hi)/2;if(ratio(m)<50)lo=m;else hi=m}let d=(lo+hi)/2;out.push([f,d,f*d/(1-f),ratio(d)].map(v=>v.toFixed(8)).join(" | "))}
 let seed=371;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<10000;i++){let a=.01+rnd(),c=.01+rnd(),B=.1+10*rnd(),x=-a+(a+c)*rnd();let y=Math.exp(-B*x),ch=(c-x)/(a+c)*Math.exp(B*a)+(x+a)/(a+c)*Math.exp(-B*c);if(y>ch+1e-8)throw Error("chord");}
 out.push("PASS 10000 seeded convex chord checks; analytic endpoints, no device fit.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
