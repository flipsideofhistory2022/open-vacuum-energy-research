function main(){
 const e=Math.E,ck=(v,m)=>{if(!v)throw Error(m)},f=x=>x.toFixed(9),T=14400,H=14400,V=.2,Ical=1e-9,Iobs=20e-9;
 function k(H,T){return T/(H+T)*Math.exp(-H/T*Math.log1p(T/H))}
 let o=["ASTER-II-015: finite-soak dielectric relaxation challenge; ALL calibration limits hypothetical.","Soak hours | endpoint capacitance threshold mF | integrated charge threshold mF | endpoint cap nA at C=1mF | 4h charge cap uC at C=1mF"];
 for(let hours of [.25,1,4,8,24]){let h=hours*3600;o.push([hours,1000*(Iobs-Ical)*e*(h+T)/V,1000*(Iobs-Ical)*T/(V*k(h,T)),1e9*(Ical+V*.001/(e*(h+T))),1e6*(Ical*T+V*.001*k(h,T))].map(f).join(" "))}
 o.push(`Nominal observation charge uC ${f(Iobs*T*1e6)}; bare endpoint threshold mF ${f(1000*Iobs*e*T/V)}; bare charge threshold mF ${f(1000*Iobs*T/V)}; 1mF .2V energy inventory uJ ${f(.5*.001*V*V*1e6)}`);
 let seed=214,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let j=0;j<10000;j++){let h=10**(5*r()-2),t=10**(5*r()-2),duration=10**(5*r()-2),c=0,ih=0,ic=0,qh=0,qc=0;for(let i=0;i<10;i++){let C=10**(-9+5*r()),tau=10**(-4+9*r()),v=2*r()-1,dec=Math.exp(-t/tau),a=-Math.expm1(-h/tau),b=-Math.expm1(-duration/tau);c+=C;ih+=C*v/tau*dec;ic+=C/tau*a*dec;qh+=C*v*b;qc+=C*a*b}
 ck(Math.abs(ih)<=ic+c/(e*(h+t))+1e-12,"endpoint");ck(Math.abs(qh)<=qc+c*k(h,duration)+1e-12,"charge");let tau=h+t;ck(Math.abs(Math.exp(-(h+t)/tau)/tau-1/(e*(h+t)))<1e-10,"sharp I");tau=duration/Math.log1p(duration/h);ck(Math.abs(Math.exp(-h/tau)*(-Math.expm1(-duration/tau))-k(h,duration))<1e-12,"sharp Q");
 let v=2*r()-1,u=2*r()-1,tau2=.1+10*r(),dt=.1+10*r(),C=1e-6,final=u+(v-u)*Math.exp(-dt/tau2),W=u*C*(final-v),dE=.5*C*(final*final-v*v),heat=.5*C*(v-u)**2*(-Math.expm1(-2*dt/tau2));ck(Math.abs(W-dE-heat)<1e-18&&heat>=0,"energy");}
 o.push("PASS 10000 randomized mixed-sign RC bounds, sharp residual extrema and step energy ledgers.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
