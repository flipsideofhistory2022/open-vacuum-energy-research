function run(log){
 const I=254,R=5622e-6,Pbus=.84e-3,P=I*I*R,V=I*R;
 const dr=Pbus/(I*I),di=Math.sqrt(I*I+Pbus/R)-I;
 log(`Table6 highest setting: reconstructed line W=${P.toFixed(9)}; in-phase V=${V.toFixed(9)}; ratio ppm=${(1e6*Pbus/P).toFixed(6)}`);
 log(`zero-other-cost break-even deltaR nOhm=${(dr*1e9).toFixed(9)}, in-phase voltage uV=${(I*dr*1e6).toFixed(9)}, uncorrected current mismatch mA=${(di*1e3).toFixed(9)}`);
 log(`Table6 resistance half-display-step per reading nOhm=500; associated W=${(I*I*.5e-6).toFixed(9)}; two-read difference worst half-step sum W=${(I*I*1e-6).toFixed(9)}`);
 log(`Table5 voltage half-display-step per reading uV=50; conditional in-phase power W=${(I*50e-6).toFixed(9)}; two-read difference W=${(I*100e-6).toFixed(9)}`);
 const c=.9997; // illustrative transfer of offline power factor, not measured in installed state
 const U=V/c,phi=Math.acos(c),deltaPhi=Math.acos(c-Pbus/(I*U))-phi;
 log(`illustrative cos(phi)=.9997: phase magnitude deg=${(phi*180/Math.PI).toFixed(9)}; power-factor difference budget=${(Pbus/(I*U)).toExponential(9)}; one-direction phase difference budget deg=${(deltaPhi*180/Math.PI).toFixed(9)}`);
 log(`equal independent resistance-error allocation per state, no other costs: strict nOhm <${(dr*1e9/2).toFixed(9)} for discriminating an observed zero added resistance`);
 if(Math.abs(I*I*(R+dr)-P-Pbus)>1e-10||Math.abs((I+di)**2*R-P-Pbus)>1e-10||Math.abs(I*U*(c-Math.cos(phi+deltaPhi))-Pbus)>1e-10)throw Error("identity failure");
 log("Three deterministic power-difference identities passed; no instrument accuracy or actual deltaR measured.");
}
run(console.log);
