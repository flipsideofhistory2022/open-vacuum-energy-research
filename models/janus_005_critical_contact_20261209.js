function run(){
const out=[],say=s=>out.push(s),assert=(x,msg)=>{if(!x)throw Error(msg)};
const Th=350,Tc=300,Gh=1,Gc=1,r0=Tc/Th,r=Math.sqrt(r0);
const ge=(gh,gc)=>1/(1/Math.sqrt(gh)+1/Math.sqrt(gc))**2;
const bound=(r,gh=Gh,gc=Gc)=>(1-r)*(Th-Tc/r)*ge(gh,gc);
say("Th=350 K Tc=300 K Gh=Gc=1 W/K");
say(`Carnot efficiency=${1-r0}; optimum r=${r}; maximum bound W=${bound(r)}`);
function integrate(r,lo,hi,C,gh=Gh,gc=Gc,n=2048){
 let Q=0,th=0,tc=0;
 const dx=(hi-lo)/n;
 for(let j=0;j<n;j++){const x=lo+(j+.5)*dx,dq=C(x)*dx;Q+=dq;th+=dq/(gh*(Th-x));tc+=dq/(gc*(x-Tc/r));}
 return {Q,th,tc,P:(1-r)*Q/(th+tc),S:Q*(r/Tc-1/Th)};
}
for(const A of [0,1,10,100,1000]){
 const mid=(Th+Tc/r)/2,D=(Th-Tc/r)/2,C=x=>1+A*Math.exp(-.5*((x-mid)/.5)**2);
 let l=0,h=D*(1-1e-10);for(let j=0;j<60;j++){const w=(l+h)/2,a=integrate(r,mid-w,mid+w,C);if(a.th+a.tc>2)h=w;else l=w;}
 const w=(l+h)/2,a=integrate(r,mid-w,mid+w,C),b=integrate(r,mid-w,mid+w,C,Gh,Gc,8192);
 assert(Math.abs(a.th+a.tc-2)<1e-6,"time");assert(a.P<=bound(r)*(1+1e-10)&&a.S>=0,"peak bound");assert(Math.abs(a.P-b.P)<1e-5,"refinement");
 say(`peak factor=${1+A} halfwidth_K=${w.toPrecision(9)} Qhot_J=${a.Q.toPrecision(9)} P_W=${a.P.toPrecision(9)} bound_fraction=${(a.P/bound(r)).toPrecision(9)} entropy_J_per_K=${a.S.toPrecision(9)}`);
}
for(const d of [.05,.01,.001,.0001,.00001]){
 const p=bound(r0+d);say(`Carnot gap=${d} ceiling_W=${p.toPrecision(9)} equal_contact_G_for_0.1W=${(.1/p).toPrecision(9)} W/K`);
}
let seed=56789;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let j=0;j<10000;j++){
 const rr=r0+(1-r0)*(.0001+.9998*rand()),gh=10**(6*rand()-3),gc=10**(6*rand()-3),D=Th-Tc/rr,lo=Tc/rr+D*(.001+.49*rand()),hi=lo+(Th-lo)*(.001+.998*rand());
 const a=integrate(rr,lo,hi,x=>.01+Math.exp(6*Math.sin(x*.7+j)),gh,gc,64);
 assert(a.P<=bound(rr,gh,gc)*(1+1e-10),"random bound");assert(a.S>=0,"entropy");
 assert(bound(rr,gh,gc)<=ge(gh,gc)*(Math.sqrt(Th)-Math.sqrt(Tc))**2*(1+1e-10),"global bound");
}
say("10000 randomized positive heat-capacity curves, unequal contacts, entropy and global bound checks passed.");
return out.join("\n")+"\n";
}
console.log(run().trimEnd());
