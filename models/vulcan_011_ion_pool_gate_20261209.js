function main(){
 const F=96485.33212,R=8.314462618,T=298.15,Q=1e-5,nu=1;
 const out=["VULCAN-011 | closed ideal twin cation pools, not calibrated material","T=298.15 K; Q=10 uC; 1 monovalent ion transferred/electron; equal fixed volumes","potential budget mV | maximum fractional redistribution | required initial inventory each nmol | minimum each nL at .5 M | at .05 M"];
 for(const m of [1,2,5,10,25,50]){let x=Math.tanh(F*m*.001/(2*R*T)),n=nu*Q/(F*x);out.push([m,x,n*1e9,n/.5*1e9,n/.05*1e9].map(y=>y.toPrecision(8)).join(" | "))}
 out.push("each pool nL at .5 M | redistribution fraction | ion chemical potential difference mV | reversible storage nJ");
 for(const v of [.1,.25,.5,1,2,5,10]){let n0=.5*v*1e-9,x=nu*Q/(F*n0);if(x>=1){out.push(v+" | depleted; infeasible");continue}let dv=2*R*T/F*Math.atanh(x),g=R*T*n0*((1+x)*Math.log1p(x)+(1-x)*Math.log1p(-x));out.push([v,x,dv*1e3,g*1e9].map(y=>y.toPrecision(8)).join(" | "))}
 let n=0;for(let i=1;i<=10000;i++){let x=i/10001,du=2*R*T/F*Math.atanh(x),xi=Math.tanh(F*du/(2*R*T)),g=(1+x)*Math.log1p(x)+(1-x)*Math.log1p(-x);if(Math.abs(xi-x)>1e-12||g<0||g>x*2*Math.atanh(x)+1e-12)throw Error("ledger");n++}out.push("PASS "+n+" inverse and convex storage checks; not experimental validation.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
