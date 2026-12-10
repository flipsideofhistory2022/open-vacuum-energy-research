function run(log){
const W=32.6,Q0=75.5/3.6,Q1=198.9/3.6,dQ=Q1-Q0,C=Q1/17.2,ratio=W/dQ;
function net(f,c,aux=0){return W-dQ*(1-f+f/c)-aux}
function threshold(c,aux=0){return (1-(W-aux)/dQ)/(1-1/c)}
log(`Published modeled case: W=${W.toFixed(6)} kWh/t, Q0=${Q0.toFixed(6)}, Q1=${Q1.toFixed(6)}, deltaQ=${dQ.toFixed(6)} kWhth/t`);
log(`W/deltaQ=${ratio.toFixed(9)} (conditional effective electrical/extra heat ratio; not measured machine efficiency); COP inferred full-source=${C.toFixed(9)}`);
for(const f of [0,.25,.5,.75,1])log(`f=${f.toFixed(2)} incremental net=${net(f,C).toFixed(9)} kWh/t; at 10 t/h=${(10*net(f,C)).toFixed(6)} kW`);
log(`shared fraction incremental break-even=${(100*threshold(C)).toFixed(6)}%; absolute internal balance threshold=${(100*(1-W/Q1)/(1-1/C)).toFixed(6)}%`);
log(`full source: new absolute net=${(W-17.2).toFixed(6)} kWh/t; baseline grid draw=${(Q0/C).toFixed(6)} kWh/t; incremental=${net(1,C).toFixed(6)} kWh/t`);
for(const aux of [0,1,5,10])log(`extra auxiliary=${aux} kWh/t; break-even heat pump fraction=${(100*threshold(C,aux)).toFixed(6)}%; full-source increment=${net(1,C,aux).toFixed(6)} kWh/t`);
let seed=44;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<10000;i++){let q0=100*u(),dq=.001+100*u(),q1=q0+dq,eta=u(),w=eta*dq,c=1.001+9*u(),f=u(),a=10*u();let g=1-f+f/c,delta=w-dq*g-a,explicit=(w-q1*g-a)-(-q0*g);if(Math.abs(delta-explicit)>1e-10||delta>w+1e-12||w-dq>1e-12)throw Error("ledger");let t=(1-(w-a)/dq)/(1-1/c);if(Math.abs(delta-dq*(1-1/c)*(f-t))>1e-10)throw Error("threshold");}
log("PASS 10000 deterministic matched-endpoint ledger and crossover checks.");
}
run(console.log);
