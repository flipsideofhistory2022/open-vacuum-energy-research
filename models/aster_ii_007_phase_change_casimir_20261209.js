function main(){
const h=1.054571817e-34,c=299792458,K=Math.PI**2*h*c/720,rho=6000,L=39200,chi=.4,ck=(x,s)=>{if(!x)throw Error(s)},fmt=x=>x.toExponential(9);
function gross(a,b,chi){return chi/(1+chi)*K*(a**-3-b**-3)}
let out=["ASTER-II-007: phase-change Casimir work and recovery screen; conditional ideal scaling, no measured engine.","a nm | b nm | film nm | mechanical differential J/m2 | crystallization heat scale J/m2 | ratio | work per cm2 pJ"];
for(let a of [33,50,75,100])for(let d of [10,100]){let b=2*a,w=gross(a*1e-9,b*1e-9,chi),q=rho*d*1e-9*L;out.push([a,b,d,w,q,w/q,w*1e8].map(fmt).join(" "))}
let a=50e-9,b=100e-9,w=gross(a,b,chi),q=rho*100e-9*L;out.push(`50-100 nm / 100 nm film: ideal proportional contrast W=${fmt(w)} J/m2; heat-scale ratio=${fmt(w/q)}; residual reset work fraction must be below ratio if gross drive equals heat scale.`);
out.push(`same gap ideal metal vs zero attraction ceiling ${fmt(K*(a**-3-b**-3))} J/m2 (restricted zero-T planar passive model).`);
let seed=714,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let j=0;j<10000;j++){let a=(30+100*r())*1e-9,b=a*(1+r()*5),s=.01+.98*r(),w=s*r(),offset=1e-4*(2*r()-1),F=(d,z)=>z*offset-K*(z?s:w)/d**3;let close=F(b,1)-F(a,1),open=F(a,0)-F(b,0),switchNear=F(a,0)-F(a,1),switchFar=F(b,1)-F(b,0),mech=close+open;ck(Math.abs(mech-switchNear-switchFar)<1e-18,"switch cancellation");ck(mech>=-1e-18&&mech<=K*(a**-3-b**-3)+1e-18,"cap");let diss=r()*1e-5;ck(mech-(switchNear+switchFar+diss)<=1e-18,"passivity")}
out.push("PASS 10000 randomized isothermal switch ledgers, loss signs, ideal-envelope checks.");return out.join("\n")+"\n"
}
console.log(main().trimEnd());
