function run(log){
const A=.64*.35,D=5.6,R=15,P=.111e-6*A,V=Math.sqrt(P*R),Voc=2*V,S=.0004719;
log(`footprint=${A.toFixed(6)} cm2; reconstructed P=${(P*1e9).toFixed(6)} nW; Vload=${(V*1e3).toFixed(6)} mV; Iload=${(V/R*1e6).toFixed(6)} uA; matched Voc=${(Voc*1e3).toFixed(6)} mV`);
log(`conditional matched effective slope=${(Voc/D*1e6).toFixed(6)} uV/K; separate-fit prediction=${(S*S*D*D/(4*R)*1e9).toFixed(6)} nW; ratio=${(S*S*D*D/(4*R)/P).toFixed(6)}`);
log(`point normalized coefficient=${(.111/(D*D)).toFixed(9)} uW/cm2/K2; Carnot at assumed Tc300K=${(D/(300+D)*100).toFixed(6)}%; minimum heat per device=${(P/(D/(300+D))*1e6).toFixed(6)} uW`);
const target=58.5e-9,eff=.6;
log(`conditional independent-replica area at 60% conversion for 58.5nW=${(target/(eff*.111e-6)).toFixed(6)} cm2; whole replicas=${Math.ceil(target/(eff*P))}; ideal 20mV loaded series count=${Math.ceil(.02/V)}`);
for(let N of [1,10,100,500]){
 let pCopies=N*P,pFixed=P,rsFixed=N*N*R;
 log(`N=${N} full replicas P=${(pCopies*1e9).toFixed(6)} nW area=${(N*A).toFixed(6)} cm2; fixed-active-area P=${(pFixed*1e9).toFixed(6)} nW Vmatched=${(N*V*1000).toFixed(6)} mV Rmatched=${rsFixed} ohm`);
}
for(let q of [0,.5,.9,.99,1])log(`N=500 fixed fill contact_fraction=${q} conditional gain=${(1/(1-q+q/500)).toFixed(6)}`);
let seed=901;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let err=0;
for(let j=0;j<2000;j++){let N=1+Math.floor(500*u()),k=.01+10*u(),q=u(),r=.01+100*u(),v=.01+u();let rs=N*N*(1-q)*r/k+N*q*r;let ratio=(N*v)**2/(4*rs)/(v*v/(4*r));let ex=1/((1-q)/k+q/N);let e=Math.abs(ratio-ex)/Math.max(1,ex);err=Math.max(err,e);if(e>1e-12||ratio>Math.max(k,N)+1e-9)throw Error("scaling");}
log(`PASS 2000 series scaling checks; max relative discrepancy=${err.toExponential(6)}`);
}
run(console.log);
