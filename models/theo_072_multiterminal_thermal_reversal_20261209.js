function run(log){
 const T=300,S=27.9e-6,D=.45,R=1e4,G=1/R,K=1e-9;
 function calc(a,b,V=null){const oc=S*(a+b);if(V===null)V=oc/2;const is=[G/2*(2*S*a-V),G/2*(2*S*b-V)],qs=[K*a+2*T*S*is[0],K*b+2*T*S*is[1]],P=V*(is[0]+is[1]),sig=(a*qs[0]+b*qs[1])/T**2-P/T;return{oc,V,I:is[0]+is[1],P,sig,qs,internal:is}}
 log("Illustrative reciprocal two-branch model, S_branch=55.8 uV/K, Gtotal=.1 mS, Kbranch=1 nW/K; no measured resistance or thermal conductance.");
 for(const [name,a,b] of [["left hot",D,0],["right hot",0,D],["both warm",D/2,D/2],["fixed-mean positive",D/2,-D/2],["fixed-mean negative",-D/2,D/2],["all equal",0,0]]){
  const z=calc(a,b);log(`${name}: Voc ${(z.oc*1e6).toFixed(6)} uV, matched P ${(z.P*1e15).toFixed(9)} fW, branch currents nA ${z.internal.map(x=>(x*1e9).toFixed(6))}, entropy ${z.sig.toExponential(8)} W/K`);
 }
 const p=calc(D,0).P;log(`For assumed 10 kOhm, nominal ${S*D*1e6} uV => ${p*1e15} fW; minimum hot heat at 300.45/300K ${p/(D/(T+D))*1e12} pW (only two temperatures, no other input).`);
 log("Differential near equilibrium at fixed common heating, analytic symmetric even signal V=b D²: if normalized at .45 K, half gradient gives 1/4 voltage and 1/16 matched power; one-sided linear alternative gives 1/2 voltage and 1/4 power. Conditional scaling, not fitted data.");
 let seed=72;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const a=(2*u()-1),b=(2*u()-1),V=(2*u()-1)*1e-4,z=calc(a,b,V),expected=K*(a*a+b*b)/T**2+(z.internal[0]**2+z.internal[1]**2)/(G/2*T);
 if(Math.abs(z.sig-expected)>1e-22||z.sig<-1e-24||Math.abs(calc(a,b).P-G*S*S*(a+b)**2/4)>1e-22||Math.abs(calc(a,b).oc-calc(b,a).oc)>1e-18)throw Error("ledger");
 }
 log("PASS 10000 linear irreversible-thermodynamic entropy, symmetry and matched-power checks.");
}
run(console.log);
