function run(log){
 const D=20;
 for(const e of [.1,.25,.5,1,2]){const ratio=((D+e)/(D-e))**2;log(`D=${D} K, each arm gradient deviation ${e} K: spurious gross-power ratio ${ratio.toFixed(8)}, relative excess ${((ratio-1)*100).toFixed(4)}%`)}
 for(const g of [.02,.05,.10,.20]){const e=D*(Math.sqrt(1+g)-1)/(Math.sqrt(1+g)+1);log(`max allowed spurious power contrast ${g*100}%: per-arm absolute gradient allowance <= ${e.toFixed(8)} K (quadratic law only)`)}
 const k=.2/(20*20);log(`Conditional 012 0.2 W baseline: +1K ${(k*21*21).toFixed(6)} W, -1K ${(k*19*19).toFixed(6)} W`);
 let count=0;
 for(let i=1;i<=100;i++){const d=10+i/10;for(let j=1;j<=100;j++){const g=j/100;const e=d*(Math.sqrt(1+g)-1)/(Math.sqrt(1+g)+1);const ratio=((d+e)/(d-e))**2;if(Math.abs(ratio-(1+g))>1e-12)throw Error("inverse");count++}}
 log(`${count} inverse-bound arithmetic checks passed; no physical calibration performed.`);
}
run(console.log);
