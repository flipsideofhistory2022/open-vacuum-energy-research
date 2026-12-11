function run(){
 const kb=8.617333262145e-5,eJ=1.602176634e-19,Th=300,Ts=250,E=.095,Q0=50;
 const n=(E,T)=>1/Math.expm1(E/(kb*T));
 const g=Q0/(E*eJ*(n(E,Th)-n(E,Ts)));
 const q=T=>g*E*eJ*(n(E,T)-n(E,Ts));
 function opt(f){let lo=Ts,hi=Th;for(let i=0;i<100;i++){let a=lo+(hi-lo)/3,b=hi-(hi-lo)/3;if(f(a)<f(b))lo=a;else hi=b;}let t=(lo+hi)/2;return {T:t,P:f(t),Qrad:q(t)};}
 const rev=T=>(Th/T-1)*q(T);
 const teg=(T,frac,K)=>{const eta=frac*(1-T/Th);return eta/(1-eta)*Math.max(0,q(T)-K*(Th-T));};
 const out=["JANUS-II-011 synthetic one-frequency equal-mode resource comparator; not device prediction."];
 const a=opt(rev);out.push(JSON.stringify({Th,Ts,E,Q0,modeRate:g,ideal:a,mu_eV:E*(1-Th/a.T)}));
 for(const [frac,K] of [[1,0],[.5,0],[.5,.5],[.25,.5]]){const b=opt(t=>teg(t,frac,K));out.push(JSON.stringify({frac,K,TEG:b,diodeRetainedFractionToBeat:b.P/a.P}));}
 let seed=11011,max=0;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){let H=250+200*u(),S=H*(.5+.45*u()),t=S+(H-S)*u(),en=.03+.25*u(),mu=en*(1-H/t),nd=1/Math.expm1((en-mu)/(kb*H)),nr=n(en,t),ns=n(en,S),j=nd-ns,p=-mu*j,qr=en*(nr-ns),pr=(H/t-1)*qr,ent=qr/S-(qr+pr)/H,err=Math.abs(p-pr);max=Math.max(max,err);if(err>1e-12||ent< -1e-12||p< -1e-12)throw Error("equivalence/ledger");}
 out.push(`PASS 10000 seeded exact-mode equivalence, sign and entropy checks; max normalized eV/mode error=${max.toExponential(8)}`);
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
