// ASTER-029 dependency-free Node.js
function main(){
 const ck=(v,m)=>{if(!v)throw Error(m)},h=6.62607015e-34,k=1.380649e-23,Th=350,Tc=300,c=1-Tc/Th;
 const n=x=>1/Math.expm1(x),ratio=x=>(x/(2*Math.sinh(x/2)))**2;
 function rj(N){return k*(Th-Tc-Tc*(N+1)*Math.expm1(Math.log(Th/Tc)/(N+1)));}
 function volt(N){let r=Math.pow(Tc/Th,1/(N+1));return Array.from({length:N},(_,i)=>1-r**(N-i));}
 function ledger(f,u,T=Th){let E=h*f,H=n(E/(k*T)),prev=H,P=0,Qc=0;for(let v of u){let A=n(E*(1-v)/(k*Tc)),j=prev-A;P+=E*v*j;Qc+=E*(1-v)*j;prev=A;}let Q=E*(H-prev);ck(Math.abs(Q-P-Qc)<1e-29,"energy");ck(Qc/Tc-Q/T>=-1e-32,"entropy");return {P,Q};}
 function rec(f){let E=h*f,H=n(E/(k*Th)),lo=0,hi=c;for(let i=0;i<55;i++){let u=(lo+hi)/2,A=n(E*(1-u)/(k*Tc));if(H-A-u*E/(k*Tc)*A*(1+A)>0)lo=u;else hi=u;}return ledger(f,[(lo+hi)/2]).P;}
 function band(f0,bw,N,bins){let low=f0-bw/2,high=f0+bw/2,recP=0,cand=0;for(let i=0;i<bins;i++){let f=low+(i+.5)*bw/bins;recP+=rec(f)*bw/bins;cand+=ledger(f,volt(N)).P*bw/bins;}let U=rj(N)*bw,s=ratio(h*high/(k*Tc)),L=s*U,L1=s*rj(1)*bw,U1=rj(1)*bw;ck(cand>=L-1e-25&&cand<=U+1e-25&&recP>=L1-1e-25&&recP<=U1+1e-25,"integral bound");return [recP,cand,L,U,U-L1,cand-recP];}
 let lines=["ASTER-029: ideal ordered N-stage thermal cycles, 350/300 K, one propagating hot spatial/polarization channel; independent spectral biases. No measured device power.","N | RJ max pW/GHz | optimal highest bias/E | lowest bias/E"];
 for(let N of [1,2,3,4,8,16,64,256]){let u=volt(N);lines.push([N,rj(N)*1e21,u[0],u.at(-1)].map(v=>v.toExponential(9)).join(" "));}
 let checks=0,seed=1949;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let N of [1,2,3,4,8,16])for(let f of [1e8,1e9,5e10,2.55e11,1e12,5e12,7.8e12,2.4e13]){
  let v=volt(N),p=ledger(f,v).P,U=rj(N),L=ratio(h*f/(k*Tc))*U;
  ck(p>=L-1e-30&&p<=U+1e-30,"pointwise enclosure");
  for(let j=0;j<100;j++){let x=Array.from({length:N},()=>.8*rand()).sort((a,b)=>b-a),z=ledger(f,x),clipped=ledger(f,x.map(v=>Math.min(c,v)));ck(z.P<=clipped.P+1e-29&&clipped.P<=U+1e-29,"clipping and bound");checks++;}
  ck(ledger(f,Array(N).fill(0),Tc).P===0,"eq");
 }
 lines.push("band center_GHz width_GHz | rec optimum pW | N2 RJ-bias candidate pW | analytic lower pW | analytic upper pW | analytic gain upper vs relaxed rec pW | numerical candidate gain pW");
 let maxerr=0;for(let [f,b] of [[50.3e9,1e9],[50.3e9,2e9],[50.3e9,5e9],[100e9,10e9],[255e9,25.5e9],[7.8e12,78e9],[7.8e12,780e9]]){
  let a=band(f,b,2,400),z=band(f,b,2,1600);maxerr=Math.max(maxerr,...z.map((x,i)=>Math.abs(x-a[i])*1e12));lines.push([f/1e9,b/1e9,...z.map(x=>x*1e12)].map(v=>v.toExponential(9)).join(" "));
 }
 function polder(f,f0,fm,a,L){let x=f0-f,y=f0+f,d=a*f,den1=x*x+d*d,den2=y*y+d*d,re1=fm*x/den1,re2=fm*y/den2,i1=fm*d/den1,i2=fm*d/den2,diff=Math.hypot(re1-re2,i1-i2),M=diff/(2*Math.sqrt((i1+L)*(i2+L)));ck(i1>0&&i2>0&&M<=1/a+1e-10,"passive merit");if(L===0)ck(Math.abs(M-1/a)<1e-9,"Gilbert identity");return {M,diff};}
 lines.push("Illustrative Polder single-mode sensitivity (not calibrated): f0=50.3GHz, fm=10GHz, alpha=.02; f_GHz | circular difference | merit L=0 | merit L=.0001 | merit L=.001");
 for(let f of [10,50.3,100,255,1000,5000,10000,24000]){let z=polder(f,50.3,10,.02,0);lines.push([f,z.diff,z.M,polder(f,50.3,10,.02,.0001).M,polder(f,50.3,10,.02,.001).M].map(v=>v.toExponential(9)).join(" "));}
 let mc=0;for(let f of [1,10,50.3,100,1000,5000,24000])for(let fm of [.0001,.01,1,10])for(let a of [.001,.02,.1]){let z=polder(f,50.3,fm,a,0),b=polder(f,50.3,fm*2,a,0);ck(Math.abs(b.diff-2*z.diff)<1e-12*Math.max(1,b.diff),"strength scaling");mc++;}
 lines.push("Ideal RJ bandwidth for 5.7291 pW incremental N2 vs N1 at low f: "+(5.7291e-12/(rj(2)-rj(1))/1e9).toFixed(6)+" GHz (RJ limit, not universal finite-frequency gain bound).");
 lines.push("PASS "+checks+" sampled clipping/bias ledgers, 48 candidate enclosures/equilibrium, "+mc+" magnetic tensor strength checks, 7 paired band quadratures; max numerical difference "+maxerr.toExponential(9)+" pW.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
