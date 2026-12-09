// Node.js dependency-free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 // G1=1, S1=1, T=1, K1=1/z in normalized algebra; all K are open-circuit branch conductances.
 function factors(r,s,k,z){let a=(1+r*s)**2/(1+r),b=1+k+z*r/(1+r)*(1-s)**2;return {a,b,zt:a/b}}
 function root(f){if(f(1)<1)return null;let l=0,h=1;for(let j=0;j<80;j++){let m=(l+h)/2;if(f(m)<1)l=m;else h=m;}return (l+h)/2}
 let lines=["Theo 039 — parallel-path linear thermoelectric diagnostic. Synthetic dimensionless ratios, no fit to PbTe or polymer.","r=added G/G1, s=added S/S1, k=added K/K1, z=baseline ZT; power ratio at fixed device dT, ZT ratio.","r | k | z | min positive s for power parity | min s for ZT parity | shunt power ratio | shunt ZT ratio"];
 let cases=0;
 for(let r of [1,9,49,999,999999])for(let k of [0,.1,1,10])for(let z of [.1,1,2]){
 let p=1/(Math.sqrt(1+r)+1),t=root(s=>factors(r,s,k,z).zt),sh=factors(r,0,k,z);
 ck(Math.abs(factors(r,p,k,z).a-1)<1e-10,"power root");
 if(t!==null)ck(Math.abs(factors(r,t,k,z).zt-1)<1e-9&&t>=p-1e-10,"zt root");
 ck(sh.a<1&&sh.zt<=sh.a,"shunt");
 if(k===.1&&z===1||r===999999&&z===1)lines.push([r,k,z,p,t,sh.a,sh.zt].map(v=>v===null?"unattainable":v.toPrecision(10)).join(" "));cases++;
 }
 let seed=4,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 let n=0;
 // Independently sum branch currents and exact constant-property reservoir heat balances incl. half Joule heating.
 for(let j=0;j<12000;j++){
 let T=300,D=(2*rand()-1)*20,Th=T+D/2,Tc=T-D/2,G=[1e-6,1e-6*10**(-2+4*rand())],S=[2e-4,2e-4*(4*rand()-2)],K=[1e-10,1e-10*10**(-2+4*rand())];
 let g=G[0]+G[1],a=(G[0]*S[0]+G[1]*S[1])/g,k=K[0]+K[1]+T*G[0]*G[1]/g*(S[0]-S[1])**2,V=a*D*rand(),I=0,Qh=0,Qc=0;
 for(let i=0;i<2;i++){let J=G[i]*(S[i]*D-V),R=1/G[i];I+=J;Qh+=K[i]*D+S[i]*Th*J-.5*J*J*R;Qc+=K[i]*D+S[i]*Tc*J+.5*J*J*R;}
 ck(Math.abs(I-g*(a*D-V))<1e-16,"current");
 ck(Math.abs(Qh-Qc-V*I)<1e-16&&Qc/Tc-Qh/Th>=-1e-20,"energy entropy");
 // exact average heat equivalence for constant properties
 ck(Math.abs((Qh+Qc)/2-(k*D+T*a*I))<1e-16,"mean heat");
 let p=factors(G[1]/G[0],S[1]/S[0],K[1]/K[0],T*G[0]*S[0]**2/K[0]);
 ck(Math.abs(p.a-g*a*a/(G[0]*S[0]**2))<1e-9&&Math.abs(p.b-k/K[0])<1e-9,"ratios");
 if(j%20===0){let V0=a*D,J0=G[0]*(S[0]*D-V0),J1=G[1]*(S[1]*D-V0);ck(Math.abs(J0+J1)<1e-16&&Math.abs(K[0]*D+K[1]*D+T*(S[0]*J0+S[1]*J1)-k*D)<1e-16,"open circuit");}
 n++;
 }
 lines.push("Example r=49, s=0, k=.1, z=1: "+JSON.stringify(factors(49,0,.1,1)));
 lines.push("Example r=999999, s=.001, k=.1, z=1: "+JSON.stringify(factors(999999,.001,.1,1)));
 lines.push(`PASS ${cases} threshold cases, ${n} randomized signed-current and heat/entropy ledgers, ${n/20} open-circuit loop checks.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
