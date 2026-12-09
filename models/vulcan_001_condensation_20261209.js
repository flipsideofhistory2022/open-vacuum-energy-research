// VULCAN-001: equilibrium flat-water saturation screen, not a device simulation.
function main(){
 const A=17.625,B=243.04,C=610.94;
 const p=t=>C*Math.exp(A*t/(B+t));
 const dew=(t,rh)=>{let g=Math.log(rh)+A*t/(B+t);return B*g/(A-g)};
 const crit=(t,d)=>p(t-d)/p(t);
 const f=x=>x.toFixed(4);
 const out=["VULCAN-001: ambient vapor partial pressure held fixed; liquid water saturation, above freezing.","Ta C | RHcrit at 2 K (%) | 4 K (%) | 6 K (%) | dew at 70% C | dew at 90% C"];
 for(const t of [10,15,20,25,30])out.push([t,...[2,4,6].map(d=>100*crit(t,d)),dew(t,.7),dew(t,.9)].map(f).join(" | "));
 out.push("25 C, RH 70%, hypothetical 6 K cooling: saturation ratio "+f(.7/crit(25,6)));
 let n=0;for(let t=10;t<=35;t+=.25)for(let rh=.5;rh<=1.000001;rh+=.005){let td=dew(t,rh);if(Math.abs(p(td)/(rh*p(t))-1)>1e-11||td>t+1e-9||crit(t,6)>=crit(t,4)||crit(t,4)>=crit(t,2))throw Error("check");n++;}
 out.push("PASS "+n+" inverse and monotonicity checks (same approximation, not independent validation).");
 return out.join("\n");
}
console.log(main());
