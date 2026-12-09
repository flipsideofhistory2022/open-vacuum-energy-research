// ASTER-027 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},e=1.602176634e-19,me=9.1093837139e-31,eps0=8.8541878128e-12,hb=6.582119569e-16,k=8.617333262145e-5,c=299792458;
 const sb={name:"InSb reference",mass:.022,eps:15.7,wp:3.14e13,g:3.39e12,wt:3.39e13,wl:3.62e13,ph:5.65e11};
 const nref=sb.wp**2*sb.mass*me*eps0*sb.eps/e**2/1e6;
 const cases=[{...sb,n:nref},{...sb,name:"InSb Hall-inspired sensitivity",n:2e16,g:e/(.022*me*6)},{name:"InAs optical fit + illustrative phonon",mass:.033,eps:12.3,n:1.5e18,g:4.5e12,wt:2*Math.PI*c*100*218.9,wl:2*Math.PI*c*100*243.3,ph:5.65e11}];
 const target=[9.215552445,1/.06],a0=z=>e**2*1e6/(z.mass*me*eps0*z.eps);
 function params(z,E,B,g=z.g){let w=E/hb,wc=e*Math.abs(B)/(z.mass*me),L=(z.wl**2-z.wt**2)*z.ph*w/((z.wt**2-w*w)**2+(z.ph*w)**2),X=(w-wc)**2+g*g,Y=(w+wc)**2+g*g,A=a0(z);return {w,wc,L,X,Y,A,g};}
 function merit(z,E,B,N=z.n,g=z.g){let p=params(z,E,B,g),a=p.A*N;return p.wc*a/Math.sqrt((a*g+p.L*p.w*p.X)*(a*g+p.L*p.w*p.Y));}
 function density(z,E,B,M){let p=params(z,E,B),D=p.wc/p.g;if(D<=M)return Infinity;let R=(D/M)**2-1,P=p.L*p.w*p.X/(p.A*p.g),Q=p.L*p.w*p.Y/(p.A*p.g);return (P+Q+Math.sqrt((P+Q)**2+4*R*P*Q))/(2*R);}
 function direct(z,E,B,N=z.n,g=z.g){let p=params(z,E,B,g),a=p.A*N,w=p.w,wc=p.wc;let d=s=>{let x=w-s*wc,y=g;return [-a*x/(w*(x*x+y*y)),a*y/(w*(x*x+y*y))];},u=d(1),v=d(-1);return Math.hypot(u[0]-v[0],u[1]-v[1])/(2*Math.sqrt((u[1]+p.L)*(v[1]+p.L)));}
 function weight(E){let H=1/Math.expm1(E/(k*350)),n=v=>1/Math.expm1((E-v)/(k*300)),lo=0,hi=E/7;for(let j=0;j<45;j++){let v=(lo+hi)/2,A=n(v);if(H-A-v*A*(1+A)/(k*300)>0)lo=v;else hi=v;}let v=(lo+hi)/2;return v*(H-n(v));}
 function coverage(z,B,N){let sum=0,a=[0,0],b=[0,0],max=0,min=Infinity;for(let j=0;j<N;j++){let E=.02+(j+.5)*.08/N,w=weight(E),M=merit(z,E,B);sum+=w;max=Math.max(max,M);min=Math.min(min,M);for(let t=0;t<2;t++)if(M>=target[t]){a[t]+=w;b[t]++;}}return [...a.map(x=>x/sum),...b.map(x=>x/N),min,max];}
 let lines=["ASTER-027: density/mobility/phonon merit screen, NOT realized optical scattering or power. n in cm^-3, mobility m^2/(V s), gamma angular s^-1.","model | n | mobility | gamma | screened plasma energy meV"];
 for(let z of cases)lines.push(z.name+" | "+[z.n,e/(z.mass*me*z.g),z.g,hb*Math.sqrt(a0(z)*z.n)*1000].map(x=>x.toExponential(8)).join(" "));
 lines.push("model | B_T | M50 | n_min50 for M9.21555 | n_min50 for M16.6667 | weighted coverage M9.21555 | weighted coverage M16.6667 | unweighted fractions | sampled min max");
 let err=0,checks=0,roots=0;
 for(let z of cases)for(let B of [.4,1,2,5,10]){let p=coverage(z,B,800),q=coverage(z,B,3200);err=Math.max(err,...p.slice(0,4).map((x,i)=>Math.abs(x-q[i])));let min=target.map(M=>density(z,.05,B,M));lines.push(z.name+" | "+[B,merit(z,.05,B),...min,...q].map(x=>x.toExponential(8)).join(" "));
 for(let j=0;j<200;j++){let E=.02+(j+.5)*.08/200;for(let N of [z.n/10,z.n,z.n*10]){
  let M=merit(z,E,B,N);ck(Math.abs(M-direct(z,E,B,N))<1e-10*Math.max(1,M)&&M<=e*B/(z.mass*me*z.g)+1e-12,"direct and ceiling");
  ck(merit(z,E,B,N*2)>=M&&merit(z,E,B,N,z.g/2)>=M,"monotonic");checks++;}
 for(let T of target){let d=density(z,E,B,T);if(Number.isFinite(d)){ck(Math.abs(merit(z,E,B,d)-T)<1e-9&&merit(z,E,B,d*.999)<T&&merit(z,E,B,d*1.001)>T,"density root");roots++;}else ck(e*B/(z.mass*me*z.g)<=T,"infeasible");}
 }}
 lines.push("InSb Hall-inspired 2 T density minimum across photon energies; finite-mobility condition only:");
 for(let E of [.02,.022,.025,.03,.04,.05,.08,.1])lines.push([E*1000,merit(cases[1],E,2),density(cases[1],E,2,target[0]),merit(cases[1],E,2,cases[1].n,0)].map(x=>x.toExponential(8)).join(" "));
 lines.push("PASS "+checks+" direct tensor/monotonicity cases, "+roots+" density threshold roots; 15 paired spectral grids; max coverage change "+err.toExponential(8)+".");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
