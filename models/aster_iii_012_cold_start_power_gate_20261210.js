function main(){
 const p=218.428999275641e-9,R0=2000,Estart=90e-9,t=.135,Ps=2.5e-6,Ptransition=20e-6,Vstart=.057,Vrun=.025,eta=.107,Iout=8e-9,Vout=.620,load=5.5e-9;
 const f=x=>x.toFixed(6),lines=["ASTER-III-012: source-dependent qualification of measured cold-start architectures (not a physical experiment)."];
 const k=Ps/p, k2=Ptransition/p;
 function limits(k){const big=2*k-1+2*Math.sqrt(k*(k-1));return [1/big,big];}
 const [a,b]=limits(k),[c,d]=limits(k2);
 lines.push(`Bose 2019: reported startup energy/time arithmetic ${f(Estart/t*1e9)} nW; tests may have distinct sources. Mean recorded soil power would supply 90nJ in ${f(Estart/p)} s if fully captured. Neither proves startup at that rate.`);
 lines.push(`Bose sustained and handover power divided by soil fixed-load mean: ${f(k)} and ${f(k2)}. At reported operating voltage, conditional currents ${f(Ps/Vrun*1e6)} and ${f(Ptransition/Vstart*1e6)} uA; use only if simultaneous.`);
 lines.push(`Soil nominal resistor RMS voltage ${f(Math.sqrt(p*R0)*1e3)} mV, RMS current ${f(Math.sqrt(p/R0)*1e6)} uA; not constant DC or open circuit.`);
 lines.push(`Under stationary affine-source, constant Rs, unchanged emf history, perfectly matched extraction: Rs <= ${f(a*R0)} ohm OR Rs >= ${f(b*R0)} ohm needed to raise average maximum available power to 2.5uW; for 20uW mean ${f(c*R0)} or ${f(d*R0)} ohm. The latter is sensitivity only; transition is brief and not a continuous mean demand.`);
 lines.push(`At Rs=R0 no hidden mismatch gain. At Rs=5ohm, source mismatch ratio ${f((1+5/R0)**2/(4*5/R0))}; this is an illustrative affine source assumption, NOT a soil estimate.`);
 lines.push(`Sebe2024: .62V at 8nA would be ${f(Vout*Iout*1e9)}nW and at 10.7% imply ${f(Vout*Iout/eta*1e9)}nW input, equivalent ${f(.1**2/(Vout*Iout/eta))} ohm at .1V. .62V transient was separate, NOT measured at efficiency point.`);
 lines.push(`At 8nA need ${f(load/Iout)} V for 5.5nW, or 1.8V needs ${f(load/1.8*1e9)} nA. No compatible output rail demonstrated. Even ideal conversion from .62V/8nA gives <5.5nW; conditional arithmetic only.`);
 lines.push(`At 56mV and voltage gain strictly >4, Vout>224mV by success definition, not a verified loaded power supply. 2026 48mV design simulation excluded.`);
 let n=0;const ck=(x,y,tol=1e-9)=>{if(Math.abs(x-y)>tol*Math.max(1,Math.abs(y)))throw Error(`${x} != ${y}`);n++};
 const ratio=x=>(1+x)**2/(4*x);
 ck(a*b,1);ck(c*d,1);ck(ratio(a),k);ck(ratio(b),k);ck(ratio(c),k2);ck(ratio(d),k2);ck(ratio(1),1);ck((Math.sqrt(p*R0))**2/R0,p);
 for(let j=1;j<=1000;j++){const x=j/100;ck(ratio(x),ratio(1/x));if(ratio(x)<1-1e-12)throw Error("matching bound");n++;}
 lines.push(`PASS ${n} reciprocal, matching and energy/unit checks.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
