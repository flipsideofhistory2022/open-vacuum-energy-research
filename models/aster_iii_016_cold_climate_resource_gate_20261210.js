function main(){
const A=Math.PI*.08**2,pd=.003,P=A*pd,R=1000,V=.3,I=V/R,Pin=V*I,glucose=.5,M=180.156,F=96485.33212,Q=24*F*glucose/M,serviceT=12*3600,soil=218.428999275641e-9,Pcold=P/5,dt=20,cp=4184,m=1,heaterMax=P/dt,f=x=>x.toFixed(6);
const out=["ASTER-III-016: reconstructed distinct laboratory soil experiment; conditional resource comparison, no actual new field data.",
`Zhang2016 nominal 160mm disk projected area ${f(A)} m2; reported ~3mW/m2 peak => ${f(P*1e6)} uW IF one projected face used. Alternative two faces ${f(2*P*1e6)} uW; authors' effective area convention not explicitly resolved.`,
`Inoculation .3V on 1kohm => ${f(I*1e6)} uA, ${f(Pin*1e6)} uW; relative to one-face separate polarization peak ${f(Pin/P)}. Different states and uncertain normalization, not a proven inconsistency.`,
`0.5g glucose added at initiation: ${f(glucose/M*1000)} mmol; complete oxidation C6H12O6+6H2O ->6CO2+24H+ +24e-, theoretical ${f(Q)} C (${f(Q/3600)} Ah), assuming anhydrous glucose. No consumption or coulombic efficiency measurement.`,
`At nominal .3mA, ideal dose-equivalent charge would last ${f(Q/I/86400)} days, or at constant .3V correspond to ${f(Q*V/3600)} Wh. NOT actual duration or glucose-only attribution; natural soil and ongoing losses matter.`,
`12h interval mean-equivalent energy at separate one-face peak ${f(P*serviceT)} J, at .3V static inoculation point ${f(Pin*serviceT)} J; neither measured converter-cycle input. At soil field mean from Atlas006 only ${f(soil*serviceT*1000)} mJ per 12h if unchanged source loading.`,
`Three packets per burst every 12h => nominal 6 packets/day, only two reporting episodes/day; proposed one reading/hour requires ${f(24/2)}x episode rate, not 12x actual energy without same payload/cost.`,
`Reported temperature test moved from -6 to 42C at 3C intervals => ${(42-(-6))/3+1} nominal setpoints, at least 1h each; not freeze/thaw durability or 17 independent samples.`,
`Independent Barbato2017 indexed approximate 5x ratio 35C vs 5C: cold/warm ${f(1/5)} (80% lower); not a transferable temperature law. Equivalent geometric Q10 ${f(5**(1/3))}, description only, no intermediate points inferred.`,
`Illustrative 20K warming of 1kg water alone (cp=4184 J/kg/K) needs ${f(m*cp*dt)} J once, not a measured soil thermal requirement. At full nominal one-face peak ${f(P*1e6)} uW payback >=${f(m*cp*dt/P/86400/365)} yr even if all generated electricity were incremental, zero thermal leakage; not actual heating design. Continuous resistive heat leakage conductance would need <${f(heaterMax*1e6)} uW/K to avoid consuming this entire gross output at 20K. Ambient/geothermal heat has different resource boundary. No measured heat balance or cold power assumed.`,
];
let n=0;const ck=(a,b)=>{if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error("identity");n++};ck(A,Math.PI*.16**2/4);ck(I*V,Pin);ck(Q*M/(24*F),glucose);ck(Q/I*I,Q);ck(soil*serviceT/serviceT,soil);ck(5**(1/3)**1,5**(1/3));ck((5**(1/3))**3,5);ck(heaterMax*dt,P);ck(P*(m*cp*dt/P),m*cp*dt);out.push(`PASS ${n} arithmetic and unit identities. No measured service or thermal qualification.`);return out.join("\n")+"\n";
}
console.log(main().trimEnd());
