function run(log){
 const F=96485.33212,R=8.314462618,T=323,C=250,y=.4,I=.003,eta=.5,Q0=50,dp0=1000,V0=.020;
 const loss=d=>R*T/F*Math.max(Math.log((y+d)*(1-y)/(y*(1-y-d))),Math.log(y*(1-y+d)/((y-d)*(1-y))));
 const delta=q=>I/F/(q/6e7*C);
 const pump=q=>2*(q/6e7)*dp0*(q/Q0)/eta;
 const net=q=>I*(V0-loss(delta(q)))-pump(q);
 function minflow(v){let lo=I/F/C/Math.min(y,1-y)*6e7*1.00000001,hi=Q0;for(let k=0;k<100;k++){let m=(lo+hi)/2;if(loss(delta(m))>v)lo=m;else hi=m;}return hi;}
 log("Reported cathode area 10 cm2; stability test 0.3 mA/cm2 -> 3 mA. 0.25 M total redox, 40% oxidized, 323 K.");
 for(const v of [.001,.002,.005,.010])log(`max outlet Nernst excursion ${v*1000} mV: minimum ideal flow ${minflow(v).toFixed(6)} mL/min; ratio to 50 ${(Q0/minflow(v)).toFixed(3)}`);
 for(const j of [2.91,5.64])log(`Conditional 10 cm2 power normalization: peak ${j} mW, two 50 mL/min streams, 50% efficiency -> each pressure cap ${(j*.001*eta/(2*Q0/6e7)).toFixed(3)} Pa`);
 log("Illustrative linear hydraulic resistance: 1000 Pa at 50 mL/min each; 20 mV pre-depletion available voltage; idealized equal streams.");
 for(const q of [.1,.2,.5,1,2,5,10,50])log(`${q} mL/min; outlet excursion ${(loss(delta(q))*1e3).toFixed(4)} mV; pump ${(pump(q)*1e6).toFixed(4)} uW; conservative net ${(net(q)*1e6).toFixed(4)} uW`);
 let best=-Infinity,bq=0;for(let j=0;j<=10000;j++){let q=.05*1000**(j/10000);if(delta(q)>=Math.min(y,1-y))continue;let w=net(q);if(w>best){best=w;bq=q;}}
 log(`sampled optimum ${bq.toFixed(6)} mL/min; net ${(best*1e6).toFixed(6)} uW; outlet excursion ${(loss(delta(bq))*1e3).toFixed(6)} mV`);
 let seed=51;const u=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const v=.0001+.02*u(),q=minflow(v),d=delta(q);if(Math.abs(loss(d)-v)>1e-10||loss(d*.99)>loss(d)||Math.abs(net(q)+pump(q)+I*loss(d)-I*V0)>1e-12)throw Error("check");}
 log("PASS 10000 flow inversion, monotonicity and electrical ledger checks");
}
run(console.log);
