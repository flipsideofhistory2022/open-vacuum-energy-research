function run(log){
 function s(q){let lo=0,hi=q/2;for(let i=0;i<70;i++){let m=(lo+hi)/2;if(2*m*(1+m)**2>q)hi=m;else lo=m;}return (lo+hi)/2}
 const eta=q=>{const x=s(q);return x*(1+2*x)/(2*(1+x)**2)};
 const out=q=>q*eta(q);
 function threshold(q,n){let lo=0,hi=1;for(let i=0;i<70;i++){let m=(lo+hi)/2;if(m*eta(m*q)>eta(q/n))hi=m;else lo=m;}return (lo+hi)/2}
 log("Dimensionless accepted RF q | optimized efficiency | 4-way concentration gain | minimum combiner transmission vs split");
 for(const q of [.001,.01,.1,.12,1,10,100])log([q,eta(q).toFixed(8),(eta(q)/eta(q/4)).toFixed(6),threshold(q,4).toFixed(8)].join(" "));
 let lo=0,hi=10;for(let i=0;i<70;i++){let m=(lo+hi)/2;if(eta(m)>.026)hi=m;else lo=m}
 const q=(lo+hi)/2;log(`Illustrative normalization eta(q)=.026: q=${q.toFixed(8)}; not measured material fit`);
 for(const n of [2,4,8,16])log(`N=${n}: split efficiency ${(eta(q/n)*100).toFixed(5)}%, lossless gain ${(eta(q)/eta(q/n)).toFixed(6)}, min transmission ${threshold(q,n).toFixed(8)}`);
 let seed=57;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const q=10**(-4+6*rand()),x=s(q),u=q/(1+x),p=u*x-x*x,n=2+Math.floor(15*rand());
 if(Math.abs(p-out(q))>1e-10*Math.max(1,p)||Math.abs(q-p-u-x*x)>1e-10*Math.max(1,q)||out(q)+1e-12<n*out(q/n)||eta(q)>1||Math.abs(2*x*(1+x)**2-q)>1e-10*Math.max(1,q))throw Error("check");
 const a=x*rand()*2;if(q*a/(1+a)-a*a>p+1e-10*Math.max(1,p))throw Error("optimum");
 }
 log("PASS 10000 backreaction, dissipation, load optimum and concentration checks");
}
run(console.log);
