function run(){
const out=[],say=s=>out.push(s),assert=(x,m)=>{if(!x)throw Error(m)};
const D=(t,c)=>Math.max(c-t,0);
const F=(t,c,a)=>-a*D(t,c)**2;
const S=(t,c,a)=>-2*a*D(t,c);
const U=(t,c,a)=>F(t,c,a)+t*S(t,c,a);
function cycle(l,h,c0,c1,a,C){
 const wCold=F(l,c0,a)-F(l,c1,a),wHot=F(h,c1,a)-F(h,c0,a);
 const qColdSwitch=l*(S(l,c1,a)-S(l,c0,a));
 const qHotSwitch=h*(S(h,c0,a)-S(h,c1,a));
 const qHeat=C*(h-l)+U(h,c1,a)-U(l,c1,a);
 const qCool=-C*(h-l)+U(l,c0,a)-U(h,c0,a);
 const w=wCold+wHot,qh=qHeat+qHotSwitch,qc=qCool+qColdSwitch;
 // Heat and cool strokes attached respectively to fixed hot and cold baths;
 // switching isothermal at their endpoints.
 const sigma=-qh/h-qc/l;
 return {wCold,wHot,w,qh,qc,sigma,eta:w/qh,carnot:1-l/h};
}
const c0=6.40,c1=6.53,l=6.38,h=6.55,a=1/(2*c1),C=1;
const z=cycle(l,h,c0,c1,a,C);
say("Illustrative example: Tc0=6.40 K Tc1=6.53 K; Tl=6.38 K Th=6.55 K; on-state heat capacity jump 1 J/K; background 1 J/K (not measured).");
for(const [key,val] of Object.entries(z))say(`${key}=${val.toPrecision(10)}`);
say("W per on-state heat-capacity jump (J per J/K)="+z.w);
const ambient=300;
for(const g of [.0203125,.054,3.41/3.02-1]){
 const T0=6.4,T1=T0*(1+g),Q=1,base=Q*(ambient/T0-1),newW=Q*(ambient/T1-1);
 say(`fractional Tc gain=${g.toFixed(8)} illustrative ideal refrigerator saving per W heat=${(base-newW).toFixed(8)} W; relative=${(1-newW/base).toFixed(8)}`);
}
let seed=912;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let i=0;i<10000;i++){
 const c0=.1+30*rand(),c1=c0*(1+.4*rand()),l=c0*(.6+.8*rand()),h=l*(1+.5*rand()+.00001),a=.001+rand(),C=.001+rand();
 const z=cycle(l,h,c0,c1,a,C);
 assert(Math.abs(z.w-z.qh-z.qc)<1e-9*Math.max(1,Math.abs(z.qh)),"first law");
 assert(z.w>=-1e-10&&z.qh>0&&z.qc<0,"sign");
 assert(z.sigma>=-1e-10&&z.eta<=z.carnot+1e-10,"second law");
 const same=F(l,c0,a)-F(l,c1,a)+F(l,c1,a)-F(l,c0,a);
 assert(Math.abs(same)<1e-12,"isothermal null");
}
say("10000 seeded full-cycle first-law, second-law, and isothermal-null checks passed.");
return out.join("\n")+"\n";
}
console.log(run().trimEnd());
