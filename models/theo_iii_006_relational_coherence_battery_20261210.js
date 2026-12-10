function run(log){
const h=p=>-(p>0?p*Math.log(p):0)-(p<1?(1-p)*Math.log(1-p):0);
function calc(r,g,x){let c=r*r*g/4,p=.5+c,q=.5-c;return {c,mean:2*c,initialErg:1,finalErg:.5+3*c,deltaErg:-.5+3*c,deltaF:2*c-h(p)/x,entropy:h(p),inputMI:(.25+c)*Math.log(1+4*c)+((.25-c)>0?(.25-c)*Math.log(1-4*c):0)}}
for(let g of [0,.25,.5,.75,1]){let z=calc(.8,g,1);log(`r=.8 g=${g.toFixed(2)} mean_gain=${z.mean.toFixed(9)} battery_ergotropy_change=${z.deltaErg.toFixed(9)} free_energy_change_x1=${z.deltaF.toFixed(9)} pair_MI=${z.inputMI.toFixed(9)}`)}
for(let r of [.8,.9,1]){let z=calc(r,1,1);log(`r=${r} g=1 critical_x=${(z.entropy/z.mean).toFixed(9)} direct_known_phase_ergotropy=${r.toFixed(9)} relative_pair_ergotropy=${(z.mean/r).toFixed(9)}`)}
let seed=718;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let maxerr=0;for(let j=0;j<10000;j++){const r=u(),g=u(),x=.01+20*u(),z=calc(r,g,x),c=z.c;let eig=[.25+c,.25,.25,.25-c];let sorted=eig.slice().sort((a,b)=>b-a);let pair=1-(sorted[1]+sorted[2]+2*sorted[3]);let bat=[.5-c,0,.5+c],s=bat.slice().sort((a,b)=>b-a);let e=bat[1]+2*bat[2]-(s[1]+2*s[2]);let finalPairEnergy=1-2*c;let err=Math.max(Math.abs(pair-z.mean),Math.abs(e-z.finalErg),Math.abs(finalPairEnergy+1+z.mean-2));maxerr=Math.max(err,maxerr);if(err>1e-12||z.inputMI< -1e-12||z.deltaF>z.mean+1e-12)throw Error("ledger");}
log(`10000 randomized spectral/energy checks PASS; max absolute error=${maxerr.toExponential(6)}`);
}
run(console.log);
