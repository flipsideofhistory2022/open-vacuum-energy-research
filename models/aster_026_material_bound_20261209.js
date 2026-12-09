// ASTER-026 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},e=1.602176634e-19,me=9.1093837139e-31,hb=6.582119569e-16,k=8.617333262145e-5,h=4.135667696e-15,scale=e*1e12/h,Tc=300,Th=350,cap=.1*(1-Tc/Th),mass=.022*me,gamma=3.39e12,wp=3.14e13,wl=3.62e13,wt=3.39e13,gph=5.65e11;
 const mob=e/(mass*gamma),n=(E,T,v=0)=>1/Math.expm1((E-v)/(k*T));
 function merit(E,B){let w=E/hb,wc=e*B/mass,ph=(wl*wl-wt*wt)*gph*w/((wt*wt-w*w)**2+(gph*w)**2);
  let D=s=>{let u=w*(w-s*wc),v=w*gamma;return [-wp*wp*u/(u*u+v*v),wp*wp*v/(u*u+v*v)];},a=D(1),b=D(-1),diff=Math.hypot(a[0]-b[0],a[1]-b[1]),pure=diff/(2*Math.sqrt(a[1]*b[1])),full=diff/(2*Math.sqrt((a[1]+ph)*(b[1]+ph)));
  ck(Math.abs(pure-mob*Math.abs(B))<1e-11&&full<=pure+1e-12,"Drude identity");return full;
 }
 function maxF(M,rho){if(M===0)return 0;let lo=0,hi=1;for(let i=0;i<60;i++){let f=(lo+hi)/2,y=Math.min(Math.sqrt(rho*f),1/(2*M)),s=M*(1-f-y*y)-Math.sqrt(f)+y;if(s>=0)lo=f;else hi=f;}return hi;}
 function required(F,rho){let x=Math.sqrt(F),y=Math.min(Math.sqrt(rho*F),(1-F)/(x+Math.sqrt(2*F-1)));return (x-y)/(1-F-y*y);}
 function center(eta){let den=(1+eta)**2+1/3,re=1-2*(1+eta)/den,im=2/Math.sqrt(3)/den;
  const t=j=>((1+2*re*Math.cos(j*2*Math.PI/3)-2*im*Math.sin(j*2*Math.PI/3))/3)**2;
  let f=t(-1),r=t(1),ell=8*eta/(3*den);ck(Math.abs(f+r+t(0)+ell-1)<1e-12,"center sum");return {f,r,ell,req:(Math.sqrt(f)-Math.sqrt(r))/ell};
 }
 // Concavity yields a tangent upper bound at the numerically located maximizer.
 function opt1(E,I,vlo,vhi){let lo=vlo,hi=vhi;const d=v=>{let A=n(E,Tc,v);return I-A-v*A*(1+A)/(k*Tc);};
  for(let j=0;j<40;j++){let v=(lo+hi)/2;if(d(v)>0)lo=v;else hi=v;}let v=(lo+hi)/2,p=v*(I-n(E,Tc,v)),s=d(v);return {p,ub:p+Math.max(0,s*(vlo-v),s*(vhi-v))};}
 function spectral(E,M,K){let H=n(E,Th),C=n(E,Tc),t=Math.SQRT2*M/(1+Math.SQRT2*M),rec=opt1(E,H,0,cap),best=rec.p,ub=rec.ub,hot=t*H+(1-t)*C;
  for(let i=0;i<K;i++){let a=cap*i/K,b=cap*(i+1)/K,am=(a+b)/2,A=n(E,Tc,am),Au=n(E,Tc,b);
    let lower=am*(hot-A)+opt1(E,t*A+(1-t)*C,0,am).p;
    let upper=opt1(E,hot,a,b).ub+opt1(E,t*Au+(1-t)*C,0,b).ub;
    ck(upper>=lower-1e-13,"interval enclosure");best=Math.max(best,lower);ub=Math.max(ub,upper);
  }return [rec.p,best,ub];
 }
 let lines=["ASTER-026: material-only reciprocity bound; modeled InSb, equal circulant port absorption; no measured scattering.","mobility e/(m*gamma)="+mob.toFixed(9)+" m^2/(V s); 90% forward and R/F<=1/9 requires merit >= "+required(.9,1/9).toFixed(9)];
 let tests=0;
 for(let B of [.4,1,2,5,10]){
  let min=Infinity,max=0,at50=merit(.05,B);for(let j=0;j<800;j++){let M=merit(.02+(j+.5)*.08/800,B);min=Math.min(min,M);max=Math.max(max,M);tests++;}
  lines.push("B "+B+" T | M50 "+at50.toFixed(8)+" | band sampled min/max "+min.toFixed(8)+" "+max.toFixed(8)+" | F50 cap R/F<=1/9 "+maxF(at50,1/9).toFixed(8)+" | perfect isolation cap "+maxF(at50,0).toFixed(8)+" | eta_min25 center "+(1/(2*at50)).toFixed(8));
 }
 for(let eta of [.003,.01,.03,.1,.3,1]){let z=center(eta);ck(Math.abs(z.req-1/(2*eta))<1e-9,"center identity");lines.push("eta "+eta+" center merit required "+z.req.toFixed(8)+" | minimum B ignoring phonons "+(z.req/mob).toFixed(8)+" T");}
 let checks=0;for(let M of [.01,.1,1,2,5,10,20,100])for(let rho of [0,1/100,1/9,1/2]){
  let fmax=maxF(M,rho);for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){let F=i/100,R=j/100,ell=1-F-R;if(ell>=0&&R<=rho*F&&Math.sqrt(F)-Math.sqrt(R)<=M*ell)ck(F<=fmax+1e-12,"F envelope");checks++;}
 }
 let therm=0;for(let E of [.02,.05,.1])for(let B of [.4,1,2,5])for(let a of [0,.003,.009,.014])for(let b of [0,a/2,a])for(let i=0;i<=10;i++)for(let j=0;j<=10-i;j++){
  let F=i/10,R=j/10,ell=1-F-R,M=merit(E,B);if(Math.abs(Math.sqrt(F)-Math.sqrt(R))>M*ell+1e-12)continue;
  let H=n(E,Th),A=n(E,Tc,a),D=n(E,Tc,b),C=n(E,Tc),jh=F*(D-H)+R*(A-H)+ell*(C-H),j1=F*(H-A)+R*(D-A)+ell*(C-A),j2=F*(A-D)+R*(H-D)+ell*(C-D),jl=ell*(H+A+D-3*C),p=a*j1+b*j2,q=-E*jh;
  ck(Math.abs(jh+j1+j2+jl)<1e-12&&Math.abs(q-p-((E-a)*j1+(E-b)*j2+E*jl))<1e-12&&q*(1-Tc/Th)-p>=-1e-12,"thermal ledger");
  let t=Math.SQRT2*M/(1+Math.SQRT2*M),u=a*(H-A),v=b*(H-D),f=t*(u+b*(A-D))-(1-t)*(a*(A-C)+b*(D-C));ck(p<=Math.max(0,u,v,f)+1e-12,"relaxed support");therm++;
 }
 lines.push("Thermal pointwise relaxation (no heat cap; independent per-frequency biases; lower/upper refer to relaxation, NOT achievable devices): B | N | K | reciprocal pW | relaxation sampled pW | relaxation enclosed upper pW");
 for(let B of [.4,1,2,5,10])for(let [N,K] of [[160,64],[640,256]]){let s=[0,0,0];for(let j=0;j<N;j++){let E=.02+(j+.5)*.08/N,v=spectral(E,merit(E,B),K);for(let i=0;i<3;i++)s[i]+=v[i]*.08/N*scale;}lines.push([B,N,K,...s].map(x=>x.toFixed(8)).join(" "));}
 lines.push("PASS "+tests+" spectral Drude checks, "+checks+" envelope grid checks, six center identities, "+therm+" thermal ledgers/support checks; per-bin bias interval enclosures with tangent bounds. Numerical midpoint integration, no certified continuum quadrature.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
