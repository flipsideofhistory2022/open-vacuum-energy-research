// THEO-VIII-002: Floquet gauge and vacuum fluorescence finite-dimensional witness.
// node models/theo_viii_002_floquet_vacuum_gauge_20261229.cjs
function run(){
 const h=x=>x>0?-x*Math.log(x):0, eq=(a,b,msg)=>{checks++;const d=Math.abs(a-b);worst=Math.max(worst,d);if(d>2e-11)throw Error(msg+" "+a+" "+b)},ge=(a,b,msg)=>{checks++;if(a<b-2e-11)throw Error(msg)};
 let checks=0,worst=0,rows=[];
 const w=1,gamma=1e-4;
 function analyze(delta,Omega,s){
  const R=Math.hypot(delta,Omega),omega0=w+delta,c=Math.sqrt((1+delta/R)/2),sn=Math.sqrt((1-delta/R)/2);
  if(!(R>0&&R<w&&omega0>0))throw Error("scope");
  const states=[[c,sn],[-sn,c]],eps=[R/2,-R/2],density=nu=>nu>0?nu**s:0;
  const down=density(w+R)*c**4,up=density(w-R)*sn**4,central=density(w)*c*c*sn*sn,P=up/(up+down),p=[P,1-P],J=down*P;
  const rate=2*J+central,power=(w+R)*J+(w-R)*J+w*central;
  eq(J,up*(1-P),"stationary balance");eq(power,w*rate,"drive ledger");ge(power,0,"radiation");
  function fourier(N,m){
   const rates=[[0,0],[0,0]],fluxes=[0,0,0],count=[0,0,0],shifted=eps.map((e,i)=>e+m[i]*w);
   let nDrive=0,correction=0;
   for(let i=0;i<2;i++)for(let f=0;f<2;f++)for(let k=-8;k<=8;k++){
    let re=0,im=0;
    // u_i(t)=exp(i m_i t)(v_i,e exp(-it),v_i,g);
    // <u_f|X|u_i> = exp(i(m_i-m_f)t)*(v_f,e*v_i,g exp(it)+v_f,g*v_i,e exp(-it)).
    for(let n=0;n<N;n++){
     const t=2*Math.PI*n/N,z=m[i]-m[f]+k;
     const a=states[f][0]*states[i][1],b=states[f][1]*states[i][0];
     re+=(a*Math.cos((z+1)*t)+b*Math.cos((z-1)*t))/N;
     im+=(a*Math.sin((z+1)*t)+b*Math.sin((z-1)*t))/N;
    }
    const a2=re*re+im*im,nu=shifted[i]-shifted[f]+k*w;
    if(a2<1e-20||nu<=0)continue;
    const r=a2*density(nu);
    rates[i][f]+=r;const event=p[i]*r,band=i===f?1:i===0?2:0;
    count[band]+=event;fluxes[band]+=event*nu;
    nDrive+=event*k*w;correction+=event*(shifted[i]-shifted[f]);
    eq(nu,i===f?w:i===0?w+R:w-R,"physical sideband invariant");
   }
   eq(rates[0][1],down,"down DFT");eq(rates[1][0],up,"up DFT");
   eq(rates[0][0],central,"carrier upper");eq(rates[1][1],central,"carrier lower");
   eq(count[0],J,"lower sideband flux");eq(count[2],J,"upper sideband flux");eq(count[1],central,"carrier flux");
   eq(fluxes.reduce((a,b)=>a+b,0),power,"DFT radiation");
   eq(correction,0,"stationary quasienergy change");eq(nDrive,power,"stationary harmonic drive exchange");
   return fluxes;
  }
  for(const m of [[0,0],[-1,0],[3,-2]]){
   const a=fourier(32,m),b=fourier(64,m);
   a.forEach((x,i)=>eq(x,b[i],"DFT refinement"));
  }
  const z=2*P-1,exc=(1+z*delta/R)/2,passive=Math.min(P,1-P);
  const bareE=omega0*exc,ergo=omega0*(exc-passive);
  ge(ergo,0,"physical ergotropy");ge(bareE,ergo,"physical work bound");
  // Direct energy sorting cross-check; shifted quasienergy difference can change sign.
  function naive(m){const e=eps.map((x,i)=>x+m[i]*w),E=e[0]*P+e[1]*(1-P),sortedE=[...e].sort((a,b)=>a-b),sortedP=[...p].sort((a,b)=>b-a);return E-sortedE.reduce((a,x,i)=>a+x*sortedP[i],0)}
  // A two-level ergotropy formula is valid only when z aligned to energy ordering; use difference sign.
  for(const m of [[0,0],[-1,0],[3,-2]]){let gap=R+(m[0]-m[1])*w;const expected=Math.max(0,gap*z);eq(naive(m),expected,"naive gauge sorted energy")}
  if(Omega===0){eq(power,0,"no-drive vacuum null");eq(exc,0,"bare ground restored");eq(ergo,0,"bare vacuum no ergotropy")}
  return {delta,Omega,bathExponent:s,R,upperPopulation:P,entropy_nats:h(P)+h(1-P),sidebandFluxOverGamma:J,carrierFluxOverGamma:central,photonRateOverGamma:rate,radiatedPowerOverHbarCarrierGamma:power,drivePowerOverHbarCarrierGamma:power,bareExcitation:exc,bareEnergyOverHbarCarrier:bareE,bareErgotropyOverHbarCarrier:ergo,naiveFloquetErgotropyGauge0:naive([0,0]),naiveFloquetErgotropyGaugeReversed:naive([-1,0]),naiveFloquetErgotropyGaugeLarge:naive([3,-2])};
 }
 const fixtures=[[-.15,.1],[.15,.1],[0,.2],[-.03,.25],[-.35,.08],[-.15,0],[.15,0]];
 for(const [d,o] of fixtures)for(const s of [0,3])rows.push(analyze(d,o,s));
 if(!(rows[1].upperPopulation>.5&&rows[1].naiveFloquetErgotropyGauge0>0&&Math.abs(rows[1].naiveFloquetErgotropyGaugeReversed)<2e-11))throw Error("named inversion witness");
 checks++;
 return {normalized:"omega=1, hbar=1; rates normalized by illustrative gamma=1e-4 omega; no measured inputs",cases:rows.length,checks,maxEqualityResidual:worst,rows};
}
if(typeof module!=="undefined")module.exports=run;
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
