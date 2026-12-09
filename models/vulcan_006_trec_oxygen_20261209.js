function main(){
 const F=96485.33212,R=8.314462618,T=293.15,p=101325,m=.005,c=23,Q=m*c*3.6,air=.2095;
 const out=["VULCAN-006 oxygen inventory (4 electron O2 reduction upper stoichiometric charge, NOT reaction rate)","PB 5 mg, 23 mAh/g per leg; charge C "+Q.toFixed(6),"fraction of one leg | oxygen nmol | pure oxygen uL at 20 C 1 atm | equivalent air uL"];
 for(const f of [.001,.01,.05,.1,1]){let n=f*Q/(4*F),v=n*R*T/p*1e9;out.push([f,n*1e9,v,v/air].map(x=>x.toFixed(6)).join(" | "))}
 out.push("headspace mL | initial air oxygen equivalent charge C | leg charge multiple");
 for(const v of [.01,.1,1,10]){const n=air*p*v*1e-6/(R*T);out.push([v,4*F*n,4*F*n/Q].map(x=>x.toFixed(6)).join(" | "))}
 const vol=1e-3*1e-3; // 1 mL = 1e-6 m3
 const ppm=.01*Q/(4*F)*R*T/(p*vol)*1e6;
 out.push("1 mL headspace, 1% charge budget if no dissolved O2: oxygen ppmv "+ppm.toFixed(4));
 out.push("100 uL liquid, hypothetical dissolved O2 0.25 mM: fraction of leg charge "+(4*F*.25e-3*.0001/Q).toFixed(8));
 let n=0;for(let i=1;i<=10000;i++){let f=i/10000,v=f*Q/(4*F)*R*T/p;if(Math.abs(4*F*p*v/(R*T)/Q-f)>1e-12)throw Error("inverse");n++}
 out.push("PASS "+n+" inverse arithmetic checks; no kinetic fit or experimental validation.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
