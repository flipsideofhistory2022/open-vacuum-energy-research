function run(){
 const k=8.617333262145e-5,g=.12,Tc=300,Te=600,Tlo=300,Thi=900,asym=.2;
 const n=T=>1/Math.expm1(g/(k*T)),f=E=>1/(1+Math.exp(E/(k*Tc)));
 const nh=n(Thi),nl=n(Tlo),ne=n(Te),alpha=(ne-nl)/(nh-nl);
 const out=[],fmt=x=>Number(x.toPrecision(12)),json=x=>JSON.stringify(x,(k,v)=>typeof v==="number"?fmt(v):v);
 function stat(a,b,c,A,B,C){const w=[A*c+A*B+b*c,a*B+a*c+C*B,C*b+C*A+a*b],s=w.reduce((a,b)=>a+b);return w.map(x=>x/s);}
 function check(v,s){if(!v)throw Error(s);}
 function calc(v,lo,hi){
 const Nl=n(lo),Nh=n(hi),w=(ne-Nl)/(Nh-Nl),l=f(-g/2),r=f(g/2-v),a=l,b=ne,c=asym*(1-r),A=1-l,B=1+ne,C=asym*r;
 const bh=w*Nh,bl=(1-w)*Nl,Bh=w*(1+Nh),Bl=(1-w)*(1+Nl);
 check(Math.abs(bh+bl-b)<1e-12&&Math.abs(Bh+Bl-B)<1e-12,"aggregate rates");
 const p=stat(a,b,c,A,B,C),p2=stat(a,bh+bl,c,A,Bh+Bl,C);
 const j=p[2]*c-p[0]*C,jh=p[1]*bh-p[2]*Bh,jl=p[1]*bl-p[2]*Bl;
 const Qh=g*jh,Ql=g*jl,Qc=(v-g)*j,P=v*j,Se=-g*j/Te-Qc/Tc,S=-Qh/hi-Ql/lo-Qc/Tc;
 check(Math.abs(jh+jl-j)<1e-12&&Math.abs(Qh+Ql+Qc-P)<1e-12,"ledger");
 check(S>=-1e-12&&S-Se>=-1e-12,"entropy");
 check(Math.abs(Math.log(bh/Bh)+g/(k*hi))<1e-12&&Math.abs(Math.log(bl/Bl)+g/(k*lo))<1e-12,"local");
 check(p.every((x,i)=>Math.abs(x-p2[i])<1e-12),"stationary");
 return {load:v,hot_weight:w,p,j,hot_jump_net:jh,cold_parallel_jump_net:jl,Qhot_eV_s:Qh,Qparallel_cold_eV_s:Ql,Qleads_eV_s:Qc,power_eV_s:P,apparent_entropy_eV_K_s:Se,true_entropy_eV_K_s:S,hidden_entropy_eV_K_s:S-Se};
 }
 out.push("JANUS-II-005: exact aggregate CTMC equivalence; synthetic, not experimental.");
 out.push(json({effective_occupation:ne,cold_occupation:nl,hot_occupation:nh,hot_coupling_fraction:alpha}));
 for(const v of [0,.03,.06,.09])out.push(json(calc(v,Tlo,Thi)));
 let seed=5005;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++)calc(.12*u(),150+449*u(),601+1199*u());
 out.push("PASS 10000 seeded channel-sum, per-channel local balance, stationary, energy and entropy inequalities.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
