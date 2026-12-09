function run(log){
const h=6.62607015e-34,k=1.380649e-23,c=299792458;
const n=(l,t)=>1/Math.expm1(h*c/(l*1e-6*k*t));
const t=300,D=100,vc=22e-6,R=4000,I=vc/R,area=250000/4e9,p=vc*vc/(4*R);
log(`Thesis nominal V=22 uV, R=4000 ohm, inferred Isc=${I*1e9} nA, affine matched P=${p*1e15} fW; nominal area ${area*1e6} mm2; density ${p/area*1e9} nW/m2`);
log(`2021 nominal inferred peak 1.4 pW / thesis matched-power proxy = ${1.4e-12/p}; different devices and normalization; no attribution`);
log("Wavelength um | cold 1 K / cold 100 K | warm 1 K / warm 100 K | cold 1 K / warm 100 K");
for(const l of [.5,1,3,8,10,13,100,1000]){
 const a=n(l,t)-n(l,t-1),b=n(l,t)-n(l,t-D),cc=n(l,t+1)-n(l,t),d=n(l,t+D)-n(l,t);
 log([l,a/b,cc/d,a/d].map(x=>x.toPrecision(7)).join(" | "));
}
log("Hypothetical same-device warm calibration upper 5.5 nA over 100 K, not thesis's cold datum:");
for(const d of [.01,.1,1,5,10])log(`delta ${d} K: thermal-current cap ${5.5*d/D} nA; to leave unexplained 70 nA current above thermal cap alone needs actual warm upper < ${70*D/d} nA`);
let seed=59;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<10000;i++){
 const T=240+100*u(),D=10+80*u(),d=D*u(),l=.5+200*u(),a=n(l,T)-n(l,T-d),b=n(l,T+d)-n(l,T),w=n(l,T+D)-n(l,T),cold=n(l,T)-n(l,T-D);
 if(a< -1e-14||a>b+1e-12*Math.max(1,w)||b>d/D*w+1e-12*Math.max(1,w)||a>d/D*w+1e-12*Math.max(1,w)||cold>w+1e-12*Math.max(1,w))throw Error("convexity");
}
log("PASS 10000 Planck occupation convexity and warm-calibration bounds");
}
run(console.log);
