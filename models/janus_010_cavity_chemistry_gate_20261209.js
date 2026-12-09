function run(){
const lines=[],say=x=>lines.push(x),assert=(b,m)=>{if(!b)throw Error(m)};
const R=8.314462618,T0=350,Tin=298,Ea=60000,Cv=4.18e6,mu=.001,d=5e-6,tau=60,L=.1,Q=1e-3/60,eta=.5;
const T=M=>1/(1/T0+R*Math.log(M)/Ea);
const pump=(d,L,tau,mu,eta)=>12*mu*L*L/(d*d*tau*eta);
say(`Synthetic example: 350 K, 298 K feed, 60 kJ/mol, 60 s, 1 L/min, 5 um gap, .1 m length, 1 mPa s, .5 pump efficiency. Area=${Q*tau/d} m2; pump=${pump(d,L,tau,mu,eta)} J/m3`);
for(const M of [1,2,5,10])for(const rec of [0,.95,.99]){const t=T(M),save=Cv*(1-rec)*(T0-Math.max(t,Tin)),p=pump(d,L,tau,mu,eta);say(`M=${M} recovery=${rec} T_K=${t.toFixed(6)} save_kJ/L=${(save/1e6).toFixed(6)} net_kJ/L=${((save-p)/1e6).toFixed(6)} Lmax_m=${Math.sqrt(save*d*d*tau*eta/(12*mu)).toFixed(6)}`);}
for(const M of [2,5,10])say(`At 298 K, thermal equivalent M=${M}: delta_K=${(1/(1/298-R*Math.log(M)/Ea)-298).toFixed(6)}`);
let seed=54123;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let i=0;i<10000;i++){const M=1+20*rand(),E=1e4+1e5*rand(),t0=300+300*rand(),t1=1/(1/t0+R*Math.log(M)/E);assert(Math.abs(Math.log(M)-E/R*(1/t1-1/t0))<1e-12,"rate");const gap=1e-6+1e-4*rand(),time=.1+200*rand(),vis=.0001+.01*rand(),eff=.1+.9*rand(),s=1+1e8*rand(),ll=Math.sqrt(s*gap*gap*time*eff/(12*vis));assert(Math.abs(pump(gap,ll,time,vis,eff)/s-1)<1e-12,"crossover");const q=.000001+rand(),length=.01+rand(),width=q*time/(gap*length),u=q/(width*gap);assert(Math.abs(length/u/time-1)<1e-12,"residence");assert(Math.abs((12*vis*length*u/(gap*gap)/eff)/pump(gap,length,time,vis,eff)-1)<1e-12,"hydraulics");}
say("10000 seeded rate, hydraulic, geometry and break-even identities passed.");return lines.join("\n")+"\n";}
console.log(run().trimEnd());
