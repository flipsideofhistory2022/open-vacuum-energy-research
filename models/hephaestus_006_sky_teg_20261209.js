function run(log){
 const c=.00016,Rt=2.5,Rc=.1,Rh=.5,h=11,A=.0121;
 log("Simplified small-delta-T thermal model; all values conditional, not weather measurements.");
 for(const q of [10,30,60,90]) for(const n of [1,3]){
  let Rtot=n*Rt+Rc+Rh,Q=q*A/(1+h*A*Rtot),D=Q*n*Rt,P=c*D*D/n;
  log(`A=${A} m2, q=${q} W/m2, n=${n}: TEG delta ${D.toFixed(3)} K, heat ${Q.toFixed(4)} W, gross ${(P*1e6).toFixed(3)} uW, density ${(P/A*1000).toFixed(3)} mW/m2, 8h ${(P*8000).toFixed(5)} mWh`);
 }
 for(let n of [1,3]){let opt=1/(h*n*Rt),diam=2*Math.sqrt(opt/Math.PI);log(`zero-contact optimum n=${n}: area ${opt.toFixed(5)} m2, circle diameter ${(diam*100).toFixed(2)} cm`);}
 let count=0;for(let i=1;i<=100;i++)for(let j=1;j<=100;j++){let q=i,A=j/1000,n=1+(i%3),Rtot=n*Rt+Rc+Rh,Q=q*A/(1+h*A*Rtot),d=Q*Rtot,P=c*(Q*n*Rt)**2/n;if(Math.abs(q*A-Q-h*A*d)>1e-12||P>Q+1e-12)throw Error("ledger");count++}log(`${count} simplified thermal balance and P<=Q checks passed`);
 for(let p of [.00005,.0001,.001]){let R=3;log(`Load 3 ohm, P=${p*1e6} uW => V=${(Math.sqrt(p*R)*1000).toFixed(3)} mV; 8h ${p*8000} mWh`);}
}
run(console.log);
