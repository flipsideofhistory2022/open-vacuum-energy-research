// ASTER-032 dependency-free Node.js
function main(){
 const ck=(v,m)=>{if(!v)throw Error(m)},k=8.617333262145e-5,e=1.602176634e-19,h=6.62607015e-34,G0=e*e/h;
 const T=300,m=e/(2*77e-18),w=.0001481990840,gamma=w/Math.SQRT2;
 const phi=x=>x===0?1:x/Math.expm1(x),f=x=>1/(1+Math.exp(x));
 function grid(mu,s,N,weight=1){return Array.from({length:N},(_,j)=>{let z=-10+(j+.5)*20/N;return [mu+s*z,weight*Math.exp(-z*z/2)*20/N/Math.sqrt(2*Math.PI)];});}
 // K(z+q/2,z-q/2)=exp(-(z-E0)^2/gamma^2-q^2/(4gamma^2)).
 function bare(T,g,E0,N){let t=k*T;return grid(E0,g/Math.SQRT2,N).reduce((a,[z,p])=>a+p/(4*t*Math.cosh(z/(2*t))**2),0)*Math.sqrt(Math.PI)*g;}
 function evalModel(T,m,g,E0,V,N,env){
  let t=k*T,zz=grid(E0,g/Math.SQRT2,N),q;
  if(env==="soft"){let s2=2*m*t,fac=2*g*g/(s2+2*g*g),Z=Math.sqrt(fac)*Math.exp(-m*m*(1-fac)/(2*s2));q=grid(m*fac,Math.sqrt(s2*fac),N,Z);}
  else if(env==="hard"){let gap=1,rho=m/gap,nb=1/Math.expm1(gap/t),p=[Math.exp(-rho*(1+nb))],n=[Math.exp(-rho*nb)];for(let j=1;j<=12;j++){p.push(p[j-1]*rho*(1+nb)/j);n.push(n[j-1]*rho*nb/j);}q=[];for(let i=0;i<p.length;i++)for(let j=0;j<n.length;j++){let x=(i-j)*gap;q.push([x,p[i]*n[j]*Math.exp(-x*x/(4*g*g))]);}}
  else q=[[0,1]];
  let F=0,R=0,heat=0,deriv=0;
  for(let [x,p] of q){if(p===0)continue;for(let [z,v] of zz){let s=p*v*Math.sqrt(Math.PI)*g,fl=f((z+(x-V)/2)/t),fr=f((z-(x-V)/2)/t),a=s*fl*(1-fr),b=s*Math.exp(-x/t)*fr*(1-fl);F+=a;R+=b;heat+=x*(a-b);if(V===0)deriv+=a/t;}}
  let I=F-R,lead=V*I-heat;ck(Math.abs(F-Math.exp(V/t)*R)<1e-10*Math.max(1,F)&&V*I>=-1e-14&&Math.abs(lead+heat-V*I)<1e-14,"balance");if(V===0)ck(Math.abs(I)+Math.abs(heat)<1e-14,"equilibrium");
  return {I,deriv,heat};
 }
 let lines=["ASTER-032: separable Gaussian resonant-pair kernel and smooth-barrier spectral-floor screen; hypothetical fixed parameters.",`gamma_meV=${(gamma*1000).toFixed(9)}; peak-limited spin-channel model, C_eff=77 aF; fixed common-reference level energies and symmetric bias.`];
 let maxerr=0,count=0;
 for(let temp of [77,150,300,350])for(let g of [gamma/2,gamma,gamma*2,.001,.01])for(let E0 of [0,.025,.1]){
  let b=bare(temp,g,E0,128),a=evalModel(temp,m,g,E0,0,64,"soft"),z=evalModel(temp,m,g,E0,0,128,"soft"),hard=evalModel(temp,m,g,E0,0,128,"hard"),el=evalModel(temp,m,g,E0,0,128,"elastic");maxerr=Math.max(maxerr,Math.abs(a.deriv-z.deriv));ck(Math.abs(el.deriv-b)<1e-12&&b<=Math.sqrt(Math.PI)*g/(4*k*temp)+1e-12&&b<=1+1e-12,"bare thermal ceiling");
  let dv=k*temp*1e-4,pos=evalModel(temp,m,g,E0,dv,128,"soft"),neg=evalModel(temp,m,g,E0,-dv,128,"soft");ck(Math.abs((pos.I-neg.I)/(2*dv)-z.deriv)<1e-8,"bias derivative");
  if(g===gamma&&E0===0)lines.push(`T=${temp} K | bare fraction ${b.toFixed(10)} | soft/bare ${(z.deriv/b).toFixed(10)} | hard/bare ${(hard.deriv/b).toFixed(10)} | contrast ${(hard.deriv/z.deriv).toFixed(8)} | Nmin for 1mS ${Math.ceil(.001/(G0*hard.deriv))}`);count++;
 }
 let b=bare(T,gamma,0,128),a=evalModel(T,m,gamma,0,0,128,"soft"),hard=evalModel(T,m,gamma,0,0,128,"hard");
 lines.push("V_mV | soft secant / soft zero-bias G | hard secant / hard zero-bias G | narrow fixed-level limiting ratio");
 for(let V of [.001,.01,.025,.05,.1,.2]){let x=evalModel(T,m,gamma,0,V,128,"soft"),y=evalModel(T,m,gamma,0,V,128,"hard"),lim=4*k*T/V*Math.tanh(V/(4*k*T));ck(Math.abs(x.I/(V*a.deriv)-lim)<.001&&Math.abs(y.I/(V*hard.deriv)-lim)<.001,"narrow limit");lines.push([V*1000,x.I/(V*a.deriv),y.I/(V*hard.deriv),lim].map(x=>x.toFixed(9)).join(" "));}
 let Nmin=Math.ceil(.001/(G0*hard.deriv)),Nfloor=Math.ceil(.001/(G0*Math.sqrt(Math.PI)*gamma/(4*k*T)));lines.push(`analytic Nfloor=${Nfloor}; model Nmin=${Nmin}; nominal area 20000 nm^2 -> ${(20000/Nmin).toFixed(9)} nm^2 per effective spin-resolved channel (not a defect density measurement).`);
 // Smooth kernel midpoint convexity in a subbarrier window; illustrative split WKB amplitude product.
 const Q=.02,t=k*T,therm=2*Math.tanh(Q/(4*t))/(Q/(2*t)),c=Q*Math.tanh(Q/(2*t)),markov=1-m/c;
 lines.push(`at Q=20 meV: midpoint thermal floor=${therm.toFixed(10)}, paired mass floor=${markov.toFixed(10)}, KMS pair factor=${(Q/t/Math.sinh(Q/t)).toFixed(10)}, product=${(therm*markov*(Q/t/Math.sinh(Q/t))).toFixed(10)}, required certified diagonal window weight for 50x exclusion=${(.02/(therm*markov*(Q/t/Math.sinh(Q/t)))).toFixed(10)}`);
 let checks=0;
 for(let U of [.1,.2,.3,1])for(let L of [1,2.3,4])for(let M of [.2,1])for(let asym of [.5,1,2]){
  let logK=(z,q)=>-5.12316722*L*Math.sqrt(M)*(Math.sqrt(U-z-q/2)+asym*Math.sqrt(U-z+q/2));
  for(let j=0;j<=100;j++){let z=-.08+.16*j/100;for(let q of [0,.001,.005,.01,.02]){if(z+q/2>=U)continue;let l=logK(z,0),p=logK(z,q)-l,r=logK(z,-q)-l;ck((Math.exp(p)+Math.exp(r))/2>=1-1e-12,"convex WKB");let tQ=q/(2*t),R=tQ===0?1:Math.sinh(tQ)/tQ*(Math.cosh(z/t)+1)/(Math.cosh(z/t)+Math.cosh(tQ));ck(R>=therm-1e-12,"Fermi ratio");checks++;}}
 }
 lines.push(`PASS ${count} paired resonance quadratures, ${checks} smooth WKB/midpoint thermal checks, finite-bias detailed balance, zero-bias derivative and energy ledger. Max paired derivative change ${maxerr.toExponential(9)}.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
