function run(log){
 const D=.05,L=.0109,d=.0005,eps=.4,rho=1000,q=1.4e-3/60,P=.009,eta=.5,A=Math.PI*D*D/4;
 function dp(k,f,mu){const u=q*f/(A*k);return L/k*(150*mu*(1-eps)**2*u/(eps**3*d*d)+1.75*rho*(1-eps)*u*u/(eps**3*d))}
 function loss(k,f,mu){return 2*q*f*dp(k,f,mu)/eta}
 function root(f,mu,target){let lo=.1,hi=30;for(let i=0;i<100;i++){let m=(lo+hi)/2;if(loss(m,f,mu)>target)lo=m;else hi=m;}return hi;}
 log("Gross measured 9 mW; two nominal equal beds; pump efficiency 0.5 illustrative; no valve/manifold loss.");
 log("flow fraction per bed | viscosity mPa s | pressure Pa | total pump mW | net mW | break-even area factor | diameter mm");
 for(const f of [.5,1])for(const mu of [.00065,.001,.0018]){const k=root(f,mu,P);log([f,mu*1000,dp(1,f,mu).toFixed(3),(1000*loss(1,f,mu)).toFixed(3),(1000*(P-loss(1,f,mu))).toFixed(3),k.toFixed(5),(1000*D*Math.sqrt(k)).toFixed(3)].join(" "))}
 log("full flow per bed, 1 mPa s | area factor | bed height mm | pressure Pa | pump mW | gross fraction needed for positive net");
 for(const k of [1,1.5,2,3,4,5])log([k,(1000*L/k).toFixed(3),dp(k,1,.001).toFixed(3),(1000*loss(k,1,.001)).toFixed(3),(loss(k,1,.001)/P).toFixed(4)].join(" "));
 const k=root(1,.001,P/2);log(`50% gross power reserved for other use: area factor ${k.toFixed(5)}, diameter ${(D*Math.sqrt(k)*1000).toFixed(3)} mm`);
 let seed=49;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const f=.1+.9*u(),mu=.0005+.002*u(),k=.5+5*u(),z=dp(k,f,mu),v=q*f/A,aa=L*150*mu*(1-eps)**2*v/(eps**3*d*d),bb=L*1.75*rho*(1-eps)*v*v/(eps**3*d);
 if(Math.abs(z-(aa/k**2+bb/k**3))>1e-10*Math.max(z,1)||!(dp(k*1.01,f,mu)<z)||Math.abs(loss(root(f,mu,P),f,mu)-P)>1e-10)throw Error("check");
 }
 log("PASS 10000 scaling, monotonicity and break-even checks");
}
run(console.log);
