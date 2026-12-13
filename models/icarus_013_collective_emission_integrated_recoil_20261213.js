function calc(){
 const c=299792458;let checks=0;
 function ck(b){if(!b)throw Error("check "+checks);checks++}
 const sinc=q=>Math.abs(q)<.01?1-q*q/6+q**4/120-q**6/5040:Math.sin(q)/q;
 const M=q=>Math.abs(q)<.01?q/3-q**3/30+q**5/840:(Math.sin(q)-q*Math.cos(q))/(q*q);
 function row(q,loss,exchange=true,T=Infinity){
  let S=sinc(q),N=M(q),D=exchange?-Math.cos(q)/q:0,L=1+loss,ap=L+S,am=L-S;
  let re,im;
  if(T===Infinity){re=L/(L*L+D*D);im=D/(L*L+D*D)}else{let er=Math.exp(-L*T),a=1-er*Math.cos(D*T),b=-er*Math.sin(D*T);re=(a*L-b*D)/(L*L+D*D);im=(a*D+b*L)/(L*L+D*D)}
  let amp=Math.hypot(re,im),P=Math.abs(N)*amp,rad=.5*((1+S)/ap*(-Math.expm1(-ap*T))+(1-S)/am*(-Math.expm1(-am*T))),res=.5*(Math.exp(-ap*T)+Math.exp(-am*T)),nr=1-res-rad;
  ck(P<=rad+1e-10);ck(nr>=-1e-10);ck(Math.abs(rad+nr+res-1)<1e-12);
  return {q,d_over_lambda:q/(2*Math.PI),loss_over_Gamma:loss,splitting_over_Gamma:D,T_Gamma:Number.isFinite(T)?T:null,radiative_yield:rad,nonradiative_fraction:nr,residual:res,max_momentum_over_E_c:P,conditional_directionality:P/rad,phase_rad:Math.atan2(im,re),instantaneous_max_rate_directionality:Math.abs(N)/Math.sqrt(1-S*S)};
 }
 function optimize(loss,exchange){let best=row(.001,loss,exchange),step=.002;for(let q=.003;q<=30;q+=step){let r=row(q,loss,exchange);if(r.max_momentum_over_E_c>best.max_momentum_over_E_c)best=r}
 let a=best.q-step,b=best.q+step;for(let i=0;i<60;i++){let x=a+(b-a)/3,y=b-(b-a)/3;if(row(x,loss,exchange).max_momentum_over_E_c<row(y,loss,exchange).max_momentum_over_E_c)a=x;else b=y}return row((a+b)/2,loss,exchange)}
 const rows=[.001,.01,.1,.5,1,2,Math.PI,5].map(q=>row(q,0));
 const best=optimize(0,true),noExchange=optimize(0,false),lossy=optimize(.1,true);
 let test=[];
 for(let q of [.1,1,2,Math.PI]){let r=row(q,.1,true),S=0,N=0;for(let j=0;j<20000;j++){let u=-1+(j+.5)*2/20000;S+=Math.cos(q*u)/20000;N+=u*Math.sin(q*u)/20000}ck(Math.abs(S-sinc(q))<1e-8);ck(Math.abs(N-M(q))<1e-8);
 let L=1.1,D=r.splitting_over_Gamma,phase=r.phase_rad,p=0;for(let j=0;j<100000;j++){let t=(j+.5)*30/100000;p+=Math.exp(-L*t)*Math.cos(D*t-phase)*N*30/100000}ck(Math.abs(Math.abs(p)-r.max_momentum_over_E_c)<2e-7);test.push({q,angular_S:S,angular_N:N,integrated_momentum:p,analytic:r.max_momentum_over_E_c});}
 const gates=[.1,1,3,10,100].map(T=>row(.1,0,true,T));
 return {model:"scalar Markov two-emitter one-excitation, fixed frequency approximation",rows,best,noExchange,lossy,gates,test,checks,conditional_100W_radiated_recoil_N:100*best.max_momentum_over_E_c/c,ideal_directed_100W_N:100/c}
}
console.log(JSON.stringify(calc(),null,2));
