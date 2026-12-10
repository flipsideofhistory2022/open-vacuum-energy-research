function main(){
 const mu=1.66,s=.35,lam=.069;
 // midpoint quadrature on finite support, with or without the 1/l prefactor
 function integrate(lo,hi,withPrefactor,N){
  let a=0,b=0;const arr=[],dx=(hi-lo)/N;
  for(let i=0;i<N;i++){const x=lo+(i+.5)*dx,g=Math.exp(-.5*((x-mu)/s)**2),w=g*Math.exp(-(x-lo)/lam)/(withPrefactor?x:1);a+=g;b+=w;arr.push([g,w]);}
  let ca=0,cb=0;for(const [g,w] of arr){if(cb+w>=.9*b){const q=(.9*b-cb)/w;return (ca+q*g)/a;}ca+=g;cb+=w;}throw Error("quantile");
 }
 const out=["VULCAN-022 | reproduction sensitivity of Zeng 2015 sample 1 current localization","mean 1.66nm; sigma .35nm; lambda .069nm; reported area carrying 90% current = 7.3%","Gaussian truncated to illustrative bounds, not raw histogram | 90%-current area fraction constant prefactor | inverse-thickness prefactor"];
 for(const lo of [.8,1,1.2,1.3]){const x=integrate(lo,2.2,false,100000),y=integrate(lo,2.2,true,100000);out.push([lo,x,y].map(v=>v.toFixed(8)).join(" | "))}
 let checks=0;for(const lo of [.8,1,1.2,1.3])for(const p of [false,true]){const a=integrate(lo,2.2,p,50000),b=integrate(lo,2.2,p,100000);if(Math.abs(a-b)>1e-7||b<=0||b>=1)throw Error("quadrature");checks++;}
 out.push("PASS "+checks+" quadrature convergence/range checks. No physical validation.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
