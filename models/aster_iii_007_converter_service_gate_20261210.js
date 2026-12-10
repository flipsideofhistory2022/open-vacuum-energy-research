function main(){
 const f=x=>x.toFixed(6),V=.28,Rs=8,eta=.837,old=.84,pin=11.2,load=4700,peak=1.07,conv=.859,range=1.28,evt=.16;
 const pmax=V*V/(4*Rs)*1000,ee=pmax*eta;
 const lines=["ASTER-III-007: Ali2023 measured-summary consistency and matched-service gates; no simulated efficiency transfer claimed.",
 `Fig19 source available ${f(pmax)} mW, reported EE implies ${f(ee)} mW; 4.7kohm would require ${f(Math.sqrt(ee*.001*load))} V. Table2 nominal 1.4V at same R would imply ${f(1.4**2/load*1000)} mW; condition identity unresolved.`,
 `Fig18 peak point input ${f(peak/conv)} mW; loss ${f(peak/conv-peak)} mW; peak conversion vs peak EE are separate conditions.`,
 `Previous .84mW bus; candidate 1.07mW point: downstream fractional efficiency must exceed ${f(old/peak*100)}% if input availability same and no other differential costs.`,
 `At largest reported Fig18 output 1.28mW: downstream efficiency threshold ${f(old/range*100)}%; this is a reported sweep endpoint, not device rated maximum.`,
 `At 85.9% assumed conversion of 11.2mW (unsupported extrapolation) predicted ${f(pin*conv)} mW, ${f(pin*conv/range)}x Fig18 upper sweep endpoint; not a justified replacement forecast.`,
 `At .8 illustrative post-regulator efficiency: useful 1.07mW point ${f(peak*.8)} mW; incremental allowance ${f((peak*.8-old)*1000)} uW; 1.28mW point ${f(range*.8)} mW; allowance ${f((range*.8-old)*1000)} uW.`,
 `At peak point .8 assumed post-regulator, ideal wall-clock .16J events/hr ${f(peak*.8*3.6/evt)} vs old ${f(old*3.6/evt)} (prior application estimate, no measured service).`,
 `Liu Table4 separate 9.9K affine proxy Rs ${f(.79/.09956)} ohm, available ${f(.79*.09956/4*1000)} mW. Ali Fig19 Rs 8 ohm closely matches ONLY that separate sweep.`,
 `If fixed source resistance and Voc proportional to deltaT: at 5.7K Voc ${f(.79*5.7/9.9)} V, MPP ${f(.79*.09956/4*1000*(5.7/9.9)**2)} mW vs reported 11.2mW in distinct apparatus. Proxy fails to explain row; do not infer actual impedance or assert contradiction between different apparatus states.`,
 `Fixed-source ideal matching: fraction =4r/(1+r)^2; source resistor 8ohm and 2.5ohm input illustrative fraction ${f(4*(2.5/8)/(1+2.5/8)**2)}. Source/loading/thermal changes not measured.`,
 ];
 let n=0;const ck=(a,b)=>{if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error("identity");n++};
 ck(pmax,2.45);ck(ee,2.05065);ck(Math.sqrt(ee*.001*load)**2/load*1000,ee);ck(peak/conv*conv,peak);ck(peak*(old/peak),old);ck(range*(old/range),old);ck(peak*.8-old,.016);ck(.79*.09956/4*1000,.79**2/(4*(.79/.09956))*1000);
 for(let i=1;i<1000;i++){const q=i/100;const a=4*q/(1+q)**2;ck(a,4/q/(1+1/q)**2);if(a>1+1e-12||a<=0)throw Error("matching bound");n++;}
 lines.push(`PASS ${n} identity, reciprocity and bound checks.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
