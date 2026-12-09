// ASTER-034 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},fmt=x=>x.toFixed(9);
 // Voltage uV, R ohm, current nA, power pW. b*1e-3 converts nA*uV to pW.
 function lower(v,R,b){let r=Math.max(v,R*b*.001/2);return r*r/R-b*.001*r;}
 function naive(vL,vU,R,b){return vL*vL/R-b*.001*vU;}
 function cycle({y= Math.sqrt(14000),eps=3,g=.01,R=10100,b=1,d=5/6,noise=.03,C=.68,F=3,restore=1,kicks=20,Cs=100,Vs=.01,t=4}={}){
  let v=Math.max(0,Math.abs(y)-eps)/(1+g),vU=(Math.abs(y)+eps)/(1-g),l=lower(v,R,b),raw=v*v/R;
  // Cs pF, Vs V: 1/2 C V² pJ, /1000 -> nJ
  let kick=kicks*.5*Cs*Vs*Vs/1000,margin=d*l-noise-C, fixed=F+restore+kick,net=t*3.6*margin-fixed;
  let crossing=margin>0?fixed/(3.6*margin):Infinity;
  return {v,vU,l,raw,sep:naive(v,vU,R,b),margin,fixed,kick,net,crossing, gross:3.6*t*d*raw,adjusted:3.6*t*(d*l-noise),cap:3.6*t*C+fixed};
 }
 let lines=["ASTER-034: passive-load joint meter-work bound and full-cycle acceptance; illustrative inputs, not experimental data.","y_uV="+fmt(Math.sqrt(14000))+" R_U=10100 ohm, eps=3 uV, gain=.01, valid fraction 5/6, adverse full-cycle .03 pW, other root exergy .68 pW, finite stores 3 nJ, restoration cap 1 nJ, 20 isolated 100 pF 10 mV precharges, duration 4 h."];
 lines.push("bias_nA | joint pW | separate DC pW (constant voltage only) | margin pW | fixed nJ | residual nJ | crossing h");
 for(let b of [0,.01,.1,.5,1,2,5,10,20,30]){let z=cycle({b});lines.push([b,z.l,z.sep,z.margin,z.fixed,z.net,z.crossing].map(fmt).join(" "));}
 let z=cycle();lines.push("representative "+JSON.stringify(z));
 function maxBias(t,d){let lo=0,hi=100; if(cycle({t,d,b:0}).net<=0)return 0;for(let i=0;i<60;i++){let m=(lo+hi)/2;if(cycle({t,d,b:m}).net>0)lo=m;else hi=m;}return lo;}
 lines.push("duration h | max bias nA for positive certificate (d=5/6) | max bias nA (d=1)");
 for(let t of [1,2,4,8,24])lines.push([t,maxBias(t,5/6),maxBias(t,1)].map(fmt).join(" "));
 // inverse voltage for chosen cycle, positive residual strict, b fixed
 function minRead(t,d,b){let lo=0,hi=1000;for(let i=0;i<60;i++){let m=(lo+hi)/2;if(cycle({t,d,b,y:m}).net>0)hi=m;else lo=m;}return hi;}
 lines.push("duration h | readout threshold uV at 1 nA | equivalent nominal power pW at 10k ohm");
 for(let t of [1,2,4,8,24]){let y=minRead(t,5/6,1);lines.push([t,y,y*y/10000].map(fmt).join(" "));}
 let count=0,seed=913,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let j=0;j<20000;j++){
  let R=100+1e5*rand(),b=50*rand(),v=Array.from({length:8},()=>1000*(rand()-.5)),m=v.reduce((a,b)=>a+b,0)/8,eps=3,g=.01*(2*rand()-1),y=m*(1+g)+eps*(2*rand()-1),L=Math.max(0,Math.abs(y)-eps)/1.01;
  let actual=v.reduce((a,x)=>a+x*x/R-x*b*.001*(2*rand()-1),0)/8;
  ck(actual>=lower(L,R,b)-1e-10,"joint lower");count++;
 }
 // tight witnesses for a known mean, with arbitrary waveform and bound on meter current.
 let tight=0;for(let R of [100,10100,1e5])for(let b of [0,.1,1,20])for(let v of [0,.1,1,10,100,1000]){
  let r=Math.max(v,R*b*.001/2),p=r===0?1:(1+v/r)/2,exact=p*(r*r/R-b*.001*r)+(1-p)*(r*r/R-b*.001*r);
  ck(Math.abs(p*r-(1-p)*r-v)<1e-10&&Math.abs(exact-lower(v,R,b))<1e-10,"tight witness");tight++;
 }
 // A resistor alone fed by meter current, steady DC, cannot certify positive net output.
 for(let R of [100,10000,1e5])for(let b of [.1,1,20]){let v=R*b*.001;ck(Math.abs(v*v/R-b*.001*v)<1e-10&&lower(v,R,b)<=1e-10,"meter only");}
 // Charge sharing with isolated precharged capacitor, no active work after connection.
 let shares=0;for(let C of [1e-12,100e-12,1e-9])for(let D of [1e-12,100e-12,1e-9])for(let v of [-.1,0,.01,.1])for(let u of [-.1,0,.01,.1]){
  let final=(C*v+D*u)/(C+D),before=.5*C*v*v+.5*D*u*u,after=.5*(C+D)*final*final,loss=.5*C*D/(C+D)*(v-u)**2;
  ck(Math.abs(before-after-loss)<1e-24&&.5*C*final*final-.5*C*v*v<=.5*D*u*u+1e-24,"charge share");shares++;
 }
 lines.push(`PASS ${count} randomized waveform bounds, ${tight} tight witnesses, 9 meter-only nulls, ${shares} charge-sharing energy balances. No measured data.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
