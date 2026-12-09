function run(log){
 const I=29.1,R=23.28,P=2.39,A=I-R;
 const eta=(f,r,l=0,a=0)=>(P-a)/(I/f-r*R+l);
 log(`Nominal reconstructed incident ${I}, reflected ${R}, absorbed ${A}, electrical ${P}, rejected cell heat ${A-P} W/cm2. Perfect recovery cell eta ${100*P/A}%`);
 for(const f of [1,.99,.95,.9]){
 for(const r of [1,.99,.95,.9,0])log(`f=${f} r=${r} eta=${(100*eta(f,r)).toFixed(6)}%`);
 }
 for(const e of [.2,.3,.35,.4]){
 const r=(I-P/e)/R,f=I/(P/e+R);
 log(`target ${100*e}%: minimum r with f=1 ${r.toFixed(9)}, minimum f with r=1 ${f.toFixed(9)}, perfect optical additional loss budget ${(P/e-A).toFixed(6)} W/cm2`);
 }
 log(`2026 Si module reported nominal 0.93 W / 38 cm2 footprint = ${(0.93/38*1000).toFixed(6)} mW/cm2; 40*.68 cm2 active nominal -> ${(0.93/(40*.68)*1000).toFixed(6)} mW/cm2. Different device/temperature; no scaling attribution.`);
 let seed=73;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let j=0;j<10000;j++){const i=1+100*u(),r0=i*u(),p=(i-r0)*u(),f=.01+.99*u(),r=u(),l=10*u(),aux=p*u(),q=i/f-r*r0+l,cellheat=i-r0-p,escape=i*(1/f-1)+(1-r)*r0;if(Math.abs(q-p-cellheat-escape-l)>1e-10|| (p-aux)/q>p/(i-r0)+1e-12)throw Error("ledger");const target=.01+.9*u(),required=(i/f+l-(p-aux)/target)/r0;if(((p-aux)/q>=target)!==(r>=required))throw Error("gate");}
 log("PASS 10000 steady photon-recovery ledger and threshold checks");
}
run(console.log);
