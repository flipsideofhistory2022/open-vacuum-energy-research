// Node.js, no packages.
function run(){
 const k=8.617333262145e-5,g=.06,Te=300,check=(ok,m)=>{if(!ok)throw Error(m)};
 function pois(m){let a=[Math.exp(-m)];for(let i=1;i<=40;i++)a.push(a[i-1]*m/i);return a}
 function weights(r,T){let n=T?1/Math.expm1(g/(k*T)):0,a=pois(r*(1+n)),b=pois(r*n),p=Array(81).fill(0);for(let i=0;i<=40;i++)for(let j=0;j<=40;j++)p[40+i-j]+=a[i]*b[j];check(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-12,"norm");for(let i=1;i<=40;i++)check(Math.abs(p[40-i]-(T?Math.exp(-i*g/(k*T))*p[40+i]:0))<1e-12,"KMS");return p}
 const f=(x,T)=>T===0?(x<0?1:x>0?0:.5):1/(1+Math.exp(x/(k*T)));
 function calc(p,v,tl,tb,asym,N=600){
  let J=0,Q=0,S=0;const dx=1.6/N;
  for(let l=-40;l<=40;l++){let q=l*g,pp=p[l+40],pm=p[40-l];if(pp+pm<1e-17)continue;
   for(let i=0;i<N;i++){let x=-.8+(i+.5)*dx,y=x-q,M=Math.exp(-.5*((x+asym*.035)/.045)**2-.5*((y-asym*.035)/.045)**2),a=f(x,tl),b=f(y-v,tl),F=M*a*(1-b)*pp*dx,R=M*b*(1-a)*pm*dx,j=F-R;J+=j;Q+=q*j;
    if(tl>0&&tb>0){let aff=(-v-q)/(k*tl)+q/(k*tb);S+=k*j*aff;check(j*aff>=-1e-16,"pair entropy")}
   }
  }
  const P=v*J,QL=-Q-P;
  if(tl>0&&tb>0){check(S>=-1e-14,"entropy");check(Math.abs(S-(QL/tl+Q/tb))<1e-12,"ledger");if(P>1e-13&&tb>tl)check(-Q>0&&P<=-Q*(1-tl/tb)+1e-12,"Carnot")}
  return {J,Q,P,QL,S};
 }
 const lines=["Energy in eV; illustrative tunnel prefactor 1/(eV s). Flux electrons/s, powers eV/s. Gap 60 meV.","rho bathK asym zero_bias_J bath_heat_into_at_zero optimum_bias_mV optimum_P bath_input_at_opt"];let cases=0;
 for(const rho of [.1,.5,1,2])for(const tb of [0,300,600]){const p=weights(rho,tb);for(const asym of [-1,0,1]){const z=calc(p,0,Te,tb,asym),eq=calc(weights(rho,Te),0,Te,Te,asym);check(Math.abs(eq.J)<1e-15&&Math.abs(eq.Q)<1e-15,"equilibrium");let best={P:0,v:0,Q:z.Q};for(let i=-50;i<=50;i++){let v=i*.001,o=calc(p,v,Te,tb,asym);if(tb===Te)check(o.P<=1e-15,"equilibrium power");if(o.P>best.P)best={...o,v}}const hi=calc(p,best.v,Te,tb,asym,1200);check(Math.abs(hi.P-best.P)<1e-12,"resolution");lines.push([rho,tb,asym,z.J,z.Q,best.v*1000,hi.P,-hi.Q].map(v=>v.toExponential(7)).join(" "));cases++}}
 const vac=weights(1,0),sym=vac.map((p,i)=>(p+vac[80-i])/2),real=calc(vac,0,0,0,1),fake=calc(sym,0,0,0,1);check(real.J===0&&real.Q===0,"ground-state null");check(Math.abs(fake.J)>1e-6&&fake.Q<0,"symmetrized active control");
 lines.push("Zero-T electronic and cavity comparison (rho=1, asym=1, zero bias):",`physical J=${real.J} Q=${real.Q}; symmetric surrogate J=${fake.J.toExponential(9)} Q=${fake.Q.toExponential(9)}`,`PASS ${cases} parameter groups, ${cases*101} bias samples, KMS, equilibrium, energy/entropy and quadrature checks. Symmetric surrogate is not vacuum.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
