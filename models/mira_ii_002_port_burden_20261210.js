// MIRA-II-002. Conditional planning arithmetic and synthetic conservation fixtures.
function calc(){
const lines=[];const log=x=>lines.push(x);const f=x=>x.toFixed(6);
const P=218.428999275641e-9,R=2000,V=Math.sqrt(P*R),I=V/R;
for(const a of [{name:"soil fixed-load RMS equivalent",V,I},{name:"illustrative 3 V / 21 nW service",V:3,I:7e-9}]){
 const p=a.V*a.I; const bv=1e-3,bi=1e-9;
 const dv=bv*a.I,di=bi*a.V, cap=dv+di;
 log(`${a.name}: V=${f(a.V*1e3)} mV I=${f(a.I*1e9)} nA P=${f(p*1e9)} nW`);
 log(`  1 mV series burden: ${f(dv*1e9)} nW; 1 nA signed branch: ${f(di*1e9)} nW; joint cap ${f(cap*1e9)} nW (${f(100*cap/p)}%)`);
 log(`  illustrative 5% single-term caps: burden ${f(.05*p/a.I*1e3)} mV OR branch current ${f(.05*p/a.V*1e12)} pA; not joint allocation`);
}
 // physical piecewise resistive fixtures with an independent signed instrument branch.
 // Is = Ic + Im; Vs = Vc + Rs*Is. Convention positive current from source to converter.
 let count=0;for(const im of [-1e-9,0,1e-9])for(const vc of [.02,3])for(const ic of [0,7e-9,10e-6]){
 const is=ic+im,rs=100,vs=vc+rs*is,vb=rs*is;
 const ps=vs*is,pc=vc*ic,pb=vb*is,pm=vc*im;
 if(Math.abs(ps-pc-pb-pm)>1e-18)throw Error("ledger");
 if(Math.abs(ps-pc)>Math.abs(vb)*Math.abs(is)+Math.abs(vc)*Math.abs(im)+1e-18)throw Error("bound");
 if(pb<0)throw Error("negative resistance heat");
 count++;
 }
 log(`PASS ${count} signed Kirchhoff energy-balance and absolute-bound fixtures; no physical measurement.`);
 // Passive Thevenin source with fixed converter resistor; illustrates that meter correction is not unloaded counterfactual.
 const e=.06,rs=2000,rl=2000,rm=1000;
 const v0=e*rl/(rs+rl),v1=e*rl/(rs+rm+rl);
 const p0=v0*v0/rl,p1=v1*v1/rl;
 log(`Illustrative stationary source (60 mV emf, 2 kohm source/load, 1 kohm series measurement): uninstrumented load ${f(p0*1e9)} nW, instrumented load ${f(p1*1e9)} nW; actual reduction ${f(100*(1-p1/p0))}%`);
 return lines.join("\n")+"\n";
}
process.stdout.write(calc());
