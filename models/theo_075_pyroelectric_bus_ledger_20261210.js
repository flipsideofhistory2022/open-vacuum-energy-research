function run(log){
const wi=.030,wo=.095,th=363.15,tc=293.15;
const net=(c,d,a=0)=>d*wo-wi/c-a;
log(`Reported capacitor example: supplied ${wi} J returned ${wo} J difference ${wo-wi} J; ratio ${wo/wi}`);
log(`Symmetric converter efficiency for zero net before auxiliaries ${Math.sqrt(wi/wo)}`);
for(const e of [.55,.6,.7,.8,.9,.95,.99,1]){
const n=net(e,e);log(`charge/discharge eta=${e}: net ${(1000*n).toFixed(6)} mJ, retained ${(100*n/(wo-wi)).toFixed(6)}%, max auxiliary ${(1000*Math.max(0,n)).toFixed(6)} mJ/cycle`);
}
for(const a of [0,.01,.03,.05]){const e=(a+Math.sqrt(a*a+4*wi*wo))/(2*wo);log(`Auxiliary ${1000*a} mJ/cycle: symmetric efficiency must exceed ${e.toFixed(9)}`)}
log(`At 20/90 C, ideal heat-only Carnot ${1-tc/th}, minimum heat for 65mJ terminal net ${(.065/(1-tc/th)).toFixed(9)} J, if only these two thermal reservoirs and restored state.`);
log(`2022 large prototype nominal specific yield ${11.2/.0417} J/kg active material; no extrapolated cycling time or net power.`);
log(`2026 lead-free material peak 3.7 J/cm3 per cycle = ${3.7e6} J/m3; no matched thermal span/power extrapolation.`);
let seed=75;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<10000;i++){
const x=.001+u(),y=x+.001+u(),c=.01+.99*u(),d=.01+.99*u(),a=u(),w=d*y-x/c-a,loss=x*(1/c-1)+y*(1-d)+a;
if(Math.abs(w+loss-(y-x))>1e-12||w>y-x+1e-12)throw Error("ledger");
const e=.001+.999*u(),root=(a+Math.sqrt(a*a+4*x*y))/(2*y);
if((e*y-x/e-a>0)!==(e>root))throw Error("threshold");
}
log("PASS 10000 signed terminal-to-bus ledger and symmetric threshold checks");
}
run(console.log);
