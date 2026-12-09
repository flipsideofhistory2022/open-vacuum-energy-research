function main(){
 const k=1.380649e-23,e=1.602176634e-19,Tc=.23,Th=.33,unit=k*Tc,U=70e-6*e/unit,G=1e8,ck=(x,s)=>{if(!x)throw Error(s)},fmt=x=>x.toFixed(8),f=x=>1/(1+Math.exp(x));
 function solve({U,eps,eh,t,v,wl,wh,g0,g1,h0,h1}){
  let edges=[];function edge(i,j,E,mu,temp,g,lead){let a=g*f((E-mu)/temp);edges.push({i,j,a,b:g-a,E,mu,temp,lead})}
  edge(0,1,eps,-v/2,1,g0*(1-wl),"L");edge(0,1,eps,v/2,1,g0*wl,"R");
  edge(2,3,eps+U,-v/2,1,g1*(1-wh),"L");edge(2,3,eps+U,v/2,1,g1*wh,"R");
  edge(0,2,eh,0,t,h0,"H");edge(1,3,eh+U,0,t,h1,"H");
  let A=Array.from({length:4},()=>Array(5).fill(0));for(let {i,j,a,b} of edges){A[i][i]-=a;A[j][i]+=a;A[j][j]-=b;A[i][j]+=b}
  A[3]=[1,1,1,1,1];for(let j=0;j<4;j++){let r=j;for(let i=j+1;i<4;i++)if(Math.abs(A[i][j])>Math.abs(A[r][j]))r=i;[A[j],A[r]]=[A[r],A[j]];let d=A[j][j];ck(Math.abs(d)>1e-15,"pivot");for(let k=j;k<5;k++)A[j][k]/=d;for(let i=0;i<4;i++)if(i!==j){let c=A[i][j];for(let k=j;k<5;k++)A[i][k]-=c*A[j][k]}}
  let p=A.map(x=>x[4]),N={L:0,R:0,H:0},Q={L:0,R:0,H:0},S=0;for(let {i,j,a,b,E,mu,temp,lead} of edges){let jp=a*p[i],jm=b*p[j],jnet=jp-jm;N[lead]+=jnet;Q[lead]+=(E-mu)*jnet;if(jp>0&&jm>0)S+=jnet*Math.log(jp/jm)}
  let J=-N.R,H=Q.H,P=v*J,K=g0*wl*(1-wl)*(f(eps-v/2)-f(eps+v/2))*(p[0]+p[1])+g1*wh*(1-wh)*(f(eps+U-v/2)-f(eps+U+v/2))*(p[2]+p[3]);
  ck(p.every(x=>x>=-1e-10)&&Math.abs(N.H)+Math.abs(N.L+N.R)<1e-9,"charge");ck(Math.abs(Q.L+Q.R+H-P)<1e-9,"energy");ck(Math.abs(J-((wh-wl)*H/U-K))<1e-9,"leak identity");ck(S>=-1e-10&&Math.abs(S-(-Q.L-Q.R-H/t))<1e-9,"entropy");return {J,H,P,K,S}
 }
 let out=["ASTER-II-003: Coulomb-coupled quantum-dot heat engine, sequential model; not measured power.",`Tc=${Tc} K Th=${Th} K U=70 microeV; U/kBTc=${fmt(U)}; gamma=${G}/s per edge group; gate midpoints fixed; Carnot=${fmt(1-Tc/Th)}`,"wrong-lead fraction | zero-bias pA | stall uV | stall heat fW | max power fW | efficiency at max power | hot heat fW at max power"];
 for(let l of [0,.01,.05,.1,.2,.3,.4,.49,.5]){let par={U,eps:-U/2,eh:-U/2,t:Th/Tc,wl:l,wh:1-l,g0:1,g1:1,h0:1,h1:1};let run=v=>solve({...par,v}),z=run(0),lo=0,hi=U*(1-Tc/Th);if(l<.5){for(let i=0;i<70;i++){let m=(lo+hi)/2;if(run(m).J>0)lo=m;else hi=m}}else hi=0;let vs=(lo+hi)/2,a=0,b=vs;for(let i=0;i<80;i++){let x=(2*a+b)/3,y=(a+2*b)/3;if(run(x).P<run(y).P)a=x;else b=y}let best=run((a+b)/2),hs=run(vs);out.push([l,z.J*G*e*1e12,vs*unit/e*1e6,hs.H*G*unit*1e15,best.P*G*unit*1e15,best.H>0?best.P/best.H:0,best.H*G*unit*1e15].map(fmt).join(" "));}
 let seed=7531,r=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){let U=.1+5*r(),p={U,eps:6*r()-3,eh:6*r()-3,t:.5+2*r(),v:6*r()-3,wl:r(),wh:r(),g0:.1+2*r(),g1:.1+2*r(),h0:.1+2*r(),h1:.1+2*r()};solve(p);if(i<100){let z=solve({...p,t:1,v:0});ck(Math.abs(z.H)+Math.abs(z.J)<1e-10,"equilibrium")}}
 out.push("PASS 10000 random exact rate ledgers and 100 equal-temperature zero-bias nulls.");return out.join("\n")+"\n"
}
console.log(main().trimEnd());
