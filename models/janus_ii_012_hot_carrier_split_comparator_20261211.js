function run(){
 const kb=8.617333262145e-5,Tc=298.15,Ts=2500,H=1.6,L=1.2,g=.1,K=4,kc=1;
 const check=(x,m)=>{if(!x)throw Error(m)};
 function binary(E,k,w){const u=g*Math.exp(-E/(kb*Ts)),r=k*Math.exp(-(E-w)/(kb*Tc)),p=(u+r)/(g+k+u+r),j=(1-p)*u-p*g,jw=p*k-(1-p)*r;check(Math.abs(j-jw)<1e-12,"binary continuity");const P=w*j,Q=E*j;check((Q-P)/Tc-Q/Ts>=-1e-12,"binary entropy");return {P,Q,j,p};}
 function shared(k,w,v){let l=K-k,uh=g*Math.exp(-H/(kb*Ts)),ul=g*Math.exp(-L/(kb*Ts)),rh=k*Math.exp(-(H-w)/(kb*Tc)),rl=l*Math.exp(-(L-v)/(kb*Tc)),rev=kc*Math.exp(-(H-L)/(kb*Tc)),a=uh+rh,b=g+k,c=ul+rl,d=g+l,e=kc,f=rev,z=[b*d+b*f+e*d,a*d+a*f+c*f,c*b+c*e+a*e],s=z.reduce((a,b)=>a+b),[p0,pH,pL]=z.map(x=>x/s),jh=pH*k-p0*rh,jl=pL*l-p0*rl,sh=p0*uh-pH*g,sl=p0*ul-pL*g,cl=pH*kc-pL*rev,P=w*jh+v*jl,Q=H*sh+L*sl,C=(H-w)*jh+(L-v)*jl+(H-L)*cl;check(Math.abs(Q-P-C)<1e-12,"shared first law");check(C/Tc-Q/Ts>=-1e-12,"shared entropy");return {P,Q,w,v,k};}
 function opt1(f,hi){let lo=0;for(let i=0;i<64;i++){let a=lo+(hi-lo)/3,b=hi-(hi-lo)/3;if(f(a).P<f(b).P)lo=a;else hi=b;}return f((lo+hi)/2);}
 function split(k){let a=opt1(w=>({...binary(H,k,w),w}),H*(1-Tc/Ts)),b=opt1(w=>({...binary(L,K-k,w),w}),L*(1-Tc/Ts));return {k,P:a.P+b.P,Q:a.Q+b.Q,w:a.w,v:b.w};}
 function optShared(k){let best=shared(k,0,0);let x0=0,x1=H,y0=0,y1=L;for(let round=0;round<5;round++){let dx=(x1-x0)/80,dy=(y1-y0)/80;for(let i=0;i<=80;i++)for(let j=0;j<=80;j++){let a=shared(k,x0+i*dx,y0+j*dy);if(a.P>best.P)best=a;}x0=Math.max(0,best.w-dx);x1=Math.min(H,best.w+dx);y0=Math.max(0,best.v-dy);y1=Math.min(L,best.v+dy);}return best;}
 const out=["JANUS-II-012 matched aggregate-rate comparator; synthetic, not PV performance."];
 for(const k of [0,.25,18/7]){const a=optShared(k),b=split(k);out.push(JSON.stringify({k,shared:a,split:b,ratio:b.P/a.P,sharedEta:a.P/a.Q,splitEta:b.P/b.Q}));}
 let best=split(0);for(let i=1;i<=400;i++){let x=split(K*i/400);if(x.P>best.P)best=x;}out.push("split feasible allocation scan="+JSON.stringify(best));
 // Exact single-site count allocation: fraction f of sites, each rate divided by f; total channel current unchanged.
 let seed=1212;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let max=0;
 for(let i=0;i<2000;i++){let f=.05+.9*u(),k=K*u(),w=H*u(),v=L*u();let a=binary(H,k,w),b=binary(L,K-k,v);let jh=f*((1-a.p)*g/f*Math.exp(-H/(kb*Ts))-a.p*g/f),jl=(1-f)*((1-b.p)*g/(1-f)*Math.exp(-L/(kb*Ts))-b.p*g/(1-f));max=Math.max(max,Math.abs(jh-a.j),Math.abs(jl-b.j));check(Math.abs(jh-a.j)<1e-12&&Math.abs(jl-b.j)<1e-12,"site allocation");shared(k,w,v);}
 out.push(`PASS 2000 seeded allocation/first-law/entropy cases; max split scaling error=${max.toExponential(8)}`);
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
