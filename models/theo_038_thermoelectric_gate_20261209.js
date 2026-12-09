// Node.js dependency-free.
function run(){
 const k=1.380649e-23,h=6.62607015e-34,e=1.602176634e-19,ck=(v,m)=>{if(!v)throw Error(m)},H=g=>g<=0||g>=1?0:-g*Math.log(g)-(1-g)*Math.log1p(-g),B=g=>g>0?H(g)**2/(4*g):0;
 let lo=.00001,hi=.99999;for(let i=0;i<80;i++){let g=(lo+hi)/2;if(2*g*Math.log((1-g)/g)>H(g))lo=g;else hi=g;}
 let opt=(lo+hi)/2,lines=["Theo 038: static elastic two-terminal thermoelectric, linear response, spin-resolved channels; no material fit.","optimal g="+opt+" coefficient P*h/(kB*dT)^2="+B(opt),"g | max_abs_Seebeck_uV/K | max_power_fW_per_channel_per_K_squared"];
 for(let g of [.01,.02,.05,.1,.2,opt,.5,.8,.9,.95,.99,1])lines.push([g,k/e*H(g)/g*1e6,B(g)*k*k/h*1e15].map(v=>v.toPrecision(10)).join(" "));
 // Exact moments of arbitrary piecewise constant transmission under logistic thermal weight.
 const tail=x=>1/(1+Math.exp(x)),M=x=>x*tail(x)+Math.log1p(Math.exp(-x));
 let seed=42,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},count=0;
 for(let j=0;j<2500;j++){let g=0,m=0;for(let i=0;i<100;i++){let a=-25+i*.5,b=a+.5,t=rand();g+=t*(tail(a)-tail(b));m+=t*(M(a)-M(b));}ck(Math.abs(m)<=H(g)+1e-12,"rearrangement");count++}
 function ledger(g,d,v,N){let a=Math.log((1-g)/g),j=0,qh=0,qc=0;for(let i=0;i<N;i++){let x=a+(40-a)*(i+.5)/N,z=tail((x+v/2)/(1+d/2))-tail((x-v/2)/(1-d/2)),w=(40-a)/N;j+=z*w;qh+=(x+v/2)*z*w;qc+=(x-v/2)*z*w;}let p=v*j;ck(Math.abs(qh-qc-p)<1e-12&&qc/(1-d/2)-qh/(1+d/2)>=-1e-12,"first second laws");return {p,qh,qc,j}}
 let n=0;for(let g of [.02,.1,opt,.5,.9,.99])for(let d of [.0001,.001,.01,.1]){let v=d*H(g)/(2*g),a=ledger(g,d,v,4096),b=ledger(g,d,v,8192),pred=B(g)*d*d;ck(Math.abs(a.p-b.p)<1e-5*pred&&b.p>0,"quadrature");if(d<=.001)ck(Math.abs(b.p/pred-1)<1e-4,"linear limit");n++;if(g===opt)lines.push(`optimum step dT/T=${d} exact/linear=${b.p/pred} eta=${b.p/b.qh}`)}
 let g1=.02,g2=1;lines.push(`50x conductance counterexample: step g=.02 Pcap=${B(g1)*k*k/h*1e15} fW/K², flat g=1 P=0; same conductance flat g=.02 also P=0.`);
 ck(B(opt)>.3&&B(1)===0,"optimum/null");
 lines.push(`PASS ${count} exact-bin random transmission bounds, ${n} paired finite-bias quadratures with heat/entropy ledger and linear limit.`);return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
