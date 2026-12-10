function main(){
 const rows=[[3,0,1,.893],[4,0,.4,.545],[5,67,3.7,2.383],[6,67,2.6,.657],[7,33,1,1.531],[8,33,.6,1.600]],tc=3600,td=3600,f=x=>x.toFixed(6),lines=["ASTER-III-018: published Table 2f charge reconstruction, not measured continuous comparator or usable work.","BES | AC vol% | last-minute I mA | excess Q C | total Q C | cycle I mA | cycle/reference % | required extra Q C | shortfall C"];
 let n=0;const ck=(x,y)=>{if(Math.abs(x-y)>1e-10*Math.max(1,Math.abs(y)))throw Error("identity");n++};
 for(const [id,ac,i,q] of rows){const steady=i*1e-3*td,total=steady+q,avg=total/(tc+td)*1000,ratio=avg/i,required=i*1e-3*tc;lines.push([id,ac,f(i),f(q),f(total),f(avg),f(100*ratio),f(required),f(required-q)].join(" | "));ck(total,avg*1e-3*(tc+td));ck(ratio,(1+q/steady)/2);ck((ratio-1)*i*1e-3*(tc+td),q-required);if(!(ratio<1))throw Error("table comparison");n++;}
 const q5=2.383,vol=.00065,mass=.1263+.3389;
 lines.push(`BES5: ${f(q5/vol)} C/m3; nominal excess electrical energy at HYPOTHETICAL constant 0.2V ${f(q5*.2)}J, or ${f(q5*.2/3.6/mass)}mWh/kg mixed solids. NOT metered terminal output. Baseline contribution 13.32C; do not count excess twice.`);
 const Qplant=16.01e-3*.0038*14*86400,Eplant=1.04e-3*.0038*14*86400;
 lines.push(`Different planted AC33 case (Water 2019 Table1, nominal14d): ${f(Qplant)} C and ${f(Eplant)} J, charge-weighted V ${f(Eplant/Qplant*1000)}mV. Separate nonplanted BES7/8 1h excess ${f(1.531/Qplant*100)} / ${f(1.6/Qplant*100)}% of nominal plant charge. Not an upper bound on plant initial storage; long external charging is distinct.`);
 lines.push(`Reported externally charged pure AC recovery percentages: charge 2.6/2.5%, energy 0.29/0.26%; energy/charge fraction ratios ${f(.29/2.6)} and ${f(.26/2.5)}. Conditional charge-weighted output/input voltage ratios if energy method and signed port boundary valid; no actual wall-power efficiency.`);
 ck(q5/vol*vol,q5);ck(Qplant*(Eplant/Qplant),Eplant);lines.push(`PASS ${n} arithmetic and table checks. No actual continuous reference run, raw trace, receiver measurement or physical validation.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
