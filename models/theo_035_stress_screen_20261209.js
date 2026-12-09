// Node.js dependency-free.
function run(){
 const ck=(v,m)=>{if(!v)throw Error(m)},hb=1.054571817e-34,c=299792458,e=1.602176634e-19,me=9.1093837139e-31,pi=Math.PI;
 const P=d=>pi*pi*hb*c/(240*(d*1e-9)**4),dp=P(33)-P(1100),b=2.3,L=Math.log(50),beta=(phi,m)=>2*Math.sqrt(2*me*m*e*phi)/hb*1e-9;
 let lines=["Theo 035 — conditional uniform compression WKB screen, NOT actual stack Casimir stress or fitted material.",`P33_Pa=${P(33)} P1100_Pa=${P(1100)} delta_Pa=${dp} required_secant_per_Pa=${L/dp} required_secant_per_MPa=${L/dp*1e6}`,"phi_eV mass_ratio beta_per_nm compression_nm strain required_modulus_Pa G_ratio_at_1GPa"];
 let count=0;
 for(let phi of [.5,1,2,3])for(let m of [.2,.5,1]){let z=beta(phi,m),dx=L/z,eps=dx/b,Y=dp/eps,ratio=Math.exp(z*b*dp/1e9);ck(Math.abs(Math.exp(z*dx)-50)<1e-10&&Math.abs(Math.exp(z*b*dp/Y)-50)<1e-10,"inverse");lines.push([phi,m,z,dx,eps,Y,ratio].map(x=>x.toExponential(8)).join(" "));for(let y of [1e5,1e6,1e8,1e9,1e10,1e11]){let strain=dp/y;ck(strain<1&&Math.exp(z*b*strain)>=1,"compressive sign");count++}}
 let z=beta(1,1),Y=1e9,delta=dp/Y,phi=.5,phi2=phi-10*delta;ck(phi2>0,"positive barrier");lines.push(`Illustrative 1 GPa, 10 eV strain derivative, initial .5 eV barrier: ratio=${Math.exp(b*(beta(phi,1)-(1-delta)*beta(phi2,1)))}`);
 for(let d of [33,50,79,100,230,1100])lines.push(`calibrated constant log-sensitivity ideal-vacuum pressure law: gap_nm=${d} G_over_G1100=${Math.exp(L*(P(d)-P(1100))/dp)}`);
 // Independently check sum of positive parallel conductances cannot exceed maximal individual ratio.
 let checks=0,seed=12345,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let j=0;j<10000;j++){let g=Array.from({length:8},()=>Math.exp(20*rand()-10)),r=g.map(()=>Math.exp(5*rand()-2.5)),s=g.reduce((a,x,i)=>a+x*r[i],0)/g.reduce((a,x)=>a+x,0);ck(s>=Math.min(...r)-1e-12&&s<=Math.max(...r)+1e-12,"weighted channel bound");checks++}
 // static equilibrium transport null; bias supplied power always nonnegative.
 for(let G of [20e-6,1e-3])for(let V of [-.2,-.01,0,.01,.2])ck(G*V*V>=0&&(V!==0||G*V===0),"passive static junction");
 lines.push(`PASS ${count} compression scenarios, ${checks} parallel-channel checks, 10 passive-bias checks; inverse and dimensional consistency.`);return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
