// Node.js; no dependencies.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},N=16,R=.225,u0=1.15,Ss=[1,2,4,8,16];
 const weights=s=>s.map((x,i)=>{let [a,b]=s.filter((_,j)=>i!==j);return -(a+b)/((x-a)*(x-b))});
 let candidates=[];for(let i=0;i<Ss.length;i++)for(let j=i+1;j<Ss.length;j++)for(let l=j+1;l<Ss.length;l++){let s=[Ss[i],Ss[j],Ss[l]],w=weights(s),L=w.reduce((a,b)=>a+Math.abs(b),0);ck(Math.abs(w.reduce((a,b)=>a+b,0))<1e-12&&Math.abs(w.reduce((a,b,i)=>a+b*s[i],0)-1)<1e-12&&Math.abs(w.reduce((a,b,i)=>a+b*s[i]**2,0))<1e-12,"weights");candidates.push({s,w,L})}
 candidates.sort((a,b)=>a.L-b.L);const {s,w,L}=candidates[0],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function obs(S,u,e,b){return S*u+e+R*S*S/N*b}
 function poly(y,x){return s.reduce((v,a,i)=>v+y[i]*s.filter((_,j)=>j!==i).reduce((p,b)=>p*(x-b)/(a-b),1),0)}
 let lines=["Synthetic design based on approximate Figure 7b single-device scale; not measured data.","Units microvolt, nanoampere, kilohm, femtowatt.","S | P parallel | Req | intrinsic Voc | intrinsic Isc | measured Voc(e=.5,b=1) | intrinsic matched power"];
 for(let S of Ss){let Req=R*S*S/N,emf=S*u0;lines.push([S,N/S,Req,emf,emf/Req,obs(S,u0,.5,1),emf*emf/(4*Req)].map(x=>x.toFixed(8)).join(" "))}
 lines.push("Three-topology combinations, worst-case voltage-error multiplier for inferred per-cell emf:");for(let x of candidates)lines.push(`${x.s.join(",")} ${x.L.toFixed(8)}`);
 lines.push(`best=${s.join(",")}; weights=${w.map(x=>x.toFixed(10)).join(",")}`);
 let count=0,errmax=0,energyCases=0;
 for(let u of [0,-u0,.1,u0,3])for(let e of [-2,0,.5])for(let b of [-3,0,1]){
  let y=s.map(S=>obs(S,u,e,b)),hat=dot(w,y);ck(Math.abs(hat-u)<1e-12,"exact recovery");
  for(let S of Ss)ck(Math.abs(poly(y,S)-obs(S,u,e,b))<1e-12,"holdout");
  for(let bits=0;bits<8;bits++){const eps=.1,pert=y.map((x,i)=>x+eps*(bits&(1<<i)?1:-1)),err=Math.abs(dot(w,pert)-u);ck(err<=eps*L+1e-12,"bound");errmax=Math.max(errmax,err)}
  count++;
  // Physical KCL with current injection b, additive readout e not a physical energy source.
  for(let S of Ss){let Req=R*S*S/N,E=S*u;for(let load of [.1,1,10].map(x=>x*Req)){let V=(E/Req+b)/(1/Req+1/load),I=(E-V)/Req,IL=V/load;ck(Math.abs(I+b-IL)<1e-10,"KCL");ck(Math.abs(E*I+b*V-I*I*Req-V*IL)<1e-9,"power balance");let Vpass=E*load/(Req+load),Ppass=Vpass*Vpass/load;ck(Ppass<=N*u*u/(4*R)+1e-9,"passive matched power");energyCases++}}
 }
 // Topology-dependent offsets can be exactly degenerate with a true per-device source.
 let y=s.map(S=>obs(S,0,.5,1)+S*u0);ck(Math.abs(dot(w,y)-u0)<1e-12,"degenerate offset");for(let S of Ss)ck(Math.abs(poly(y,S)-(obs(S,0,.5,1)+S*u0))<1e-12,"degenerate holdout");
 lines.push(`max observed per-cell error with bounded .1 uV/readout = ${errmax.toFixed(8)} uV; analytic ${(.1*L).toFixed(8)} uV`);
 lines.push(`PASS ${count} exact synthetic cases, ${count*8} signed error controls, ${energyCases} load balances; topology-correlated-offset counterexample retained.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
