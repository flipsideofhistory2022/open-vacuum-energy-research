function main(){
 const h=6.62607015e-34,k=1.380649e-23,nu=1e13,Tc=300,Th=350,B=1e9,E=h*nu,x=E/(k*Tc),n=T=>1/Math.expm1(E/(k*T)),nc=n(Tc),nh=n(Th),d=nh-nc,ck=(v,m)=>{if(!v)throw Error(m)},f=v=>v.toFixed(9),S=n=>(1+n)*Math.log1p(n)-(n===0?0:n*Math.log(n));
 function free(n,nc,x){return x*(n-nc)-(S(n)-S(nc))}
 function compare(nc,d,a,b,x){let n1=nc+d*a,n2=nc+d*b,cc=d*d*a*b,nplus=nc+d*(a+b),joint=free(nplus,nc,x),local=free(n1,nc,x)+free(n2,nc,x),I=S(n1)+S(n2)-S(nplus)-S(nc);let lo=0,hi=1;for(let i=0;i<60;i++){let m=(lo+hi)/2;if(free(nc+d*(a+b)*m,nc,x)<local)lo=m;else hi=m}return {n1,n2,cc,joint,local,I,eta:(lo+hi)/2,g2:1+cc/(n1*n2)}}
 let p=k*Tc*B*1e12,o=["ASTER-II-009: passive thermal-light correlation routing; illustrative single spatial/polarization channel, 1 GHz narrow band.",`frequency THz=${nu/1e12}; Tc=${Tc}; Th=${Th}; nc=${f(nc)} nh=${f(nh)}; hot excess power pW=${f(E*d*B*1e12)}`,"split | path transmission A | path transmission B | g2 cross | local exergy pW | joint exergy pW | matched direct exergy pW | recombiner transmission threshold"];
 for(let [s,a,b] of [[.5,1,1],[.5,.8,.8],[.5,.8,.2],[.1,1,1],[.5,.1,.1],[.5,.01,.01]]){let z=compare(nc,d,s*a,(1-s)*b,x);o.push([s,a,b,z.g2,z.local*p,z.joint*p,free(nc+d*(s*a+(1-s)*b),nc,x)*p,z.eta].map(f).join(" "))}
 let z=compare(nc,d,.5,.5,x);o.push(`balanced joint/local ratio=${f(z.joint/z.local)}; correlation contribution pW=${f(z.I*p)}; matched direct equals joint; threshold recombiner power transmission=${f(z.eta)}`);
 let seed=521,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){let c=.01+5*r(),x=Math.log1p(1/c),d=.01+3*r(),s=r(),a=s*r(),b=(1-s)*r(),z=compare(c,d,a,b,x),direct=free(c+d,c,x);let tr=z.n1+z.n2,det=z.n1*z.n2-z.cc,disc=Math.sqrt(Math.max(0,tr*tr-4*det)),hi=(tr+disc)/2,lo=(tr-disc)/2;ck(Math.abs(hi-(c+d*(a+b)))<1e-9&&Math.abs(lo-c)<1e-9,"eig");ck(Math.abs(z.joint-z.local-z.I)<1e-12&&z.I>=-1e-12&&z.joint<=direct+1e-12,"resource");ck(Math.abs(free(c+d*(a+b)*z.eta,c,x)-z.local)<1e-12,"threshold");ck(Math.abs(z.joint-(x*d*(a+b)-(S(c+d*(a+b))-S(c))))<1e-12,"energy entropy");}
 o.push("PASS 10000 randomized eigenvalue, entropy, monotonicity and recombination-threshold checks.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
