// DAEDALUS-III-013; node models/daedalus_iii_013_coherent_spectral_budget_20261212.js
function run(){
 const k=1.380649e-23,h=6.62607015e-34,Tc=300,Th=330,t=Th/Tc,dx=.02,N=3000,areas=[.5,1,2,4],E=Array.from({length:N},(_,j)=>-30+(j+.5)*dx),F=x=>1/(1+Math.exp(x));
 const W=Array.from({length:81},(_,iv)=>E.map(x=>iv*.01*(F(x/t)-F(x-iv*.01))));
 let checks=0;const cases=[];
 const calc=(v,c,A,kind,step=.01)=>{let I=0,Q=0;for(let x=-40+step/2;x<40;x+=step){let z=(x-c)*Math.PI/A,T=kind==="quartic"?1/(1+z**4/4):1/(1+z*z),d=F(x/t)-F(x-v);I+=T*d*step;Q+=T*x*d*step}return{v,c,A,P:v*I,Q,eta:v*I/Q,entropy:Q*(1-1/t)-v*I}};
 function scan(A,kind){let best={P:-Infinity};for(let ic=0;ic<=80;ic++){let c=ic*.1,T=E.map(x=>{let z=(x-c)*Math.PI/A;return (kind==="quartic"?1/(1+z**4/4):1/(1+z*z))*dx});for(let iv=1;iv<=80;iv++){let P=0;for(let j=0;j<N;j++)P+=T[j]*W[iv][j];if(P>best.P)best={P,v:iv*.01,c,A};checks++}}let fine=best;for(let iv=-5;iv<=5;iv++)for(let ic=-5;ic<=5;ic++){let v=best.v+iv*.002,c=best.c+ic*.02;if(v<=0)continue;let o=calc(v,c,A,kind,.02);if(o.P>fine.P)fine=o}return calc(fine.v,fine.c,A,kind,.005)}
 for(const A of areas){
  const l=scan(A,"lorentzian"),q=scan(A,"quartic");
  let b={P:-Infinity};for(let j=1;j<=20;j++){let o=scan(2*A*j/20,"lorentzian");if(o.P>b.P)b=o}
  let f=b;for(let j=-5;j<=5;j++){let a=b.A+j*A*.02;if(a<=0||a>2*A+1e-12)continue;for(let iv=-3;iv<=3;iv++)for(let ic=-3;ic<=3;ic++){let v=b.v+iv*.001,c=b.c+ic*.01;if(v<=0)continue;let o=calc(v,c,a,"lorentzian",.01);if(o.P>f.P)f=o}}
  b=calc(f.v,f.c,f.A,"lorentzian",.005);
  let box={P:-Infinity};for(let iv=1;iv<=80;iv++){let v=iv*.01,rank=W[iv].slice().sort((a,b)=>b-a),m=Math.round(A/dx),P=rank.slice(0,m).reduce((s,x)=>s+x*dx,0);if(P>box.P)box={P,v};}
  if(q.P>box.P+1e-7||q.entropy<0||l.entropy<0||b.entropy<0)throw Error("bound/entropy");
  cases.push({A,lorentzian:l,quartic:q,same_total_coupling_lorentzian:b,boxcar_sampled:box,two_independent_channels_P:2*l.P,ratio_equal_area:q.P/l.P,ratio_equal_coupling:q.P/b.P,ratio_boxcar_sampled:q.P/box.P,ratio_two_channels:q.P/(2*l.P),refinement_abs:Math.abs(q.P-calc(q.v,q.c,A,"quartic",.01).P)});
 }
 return{Tc,Th,dx,N,powerUnit_W:(k*Tc)**2/h,cases,gridEvaluations:checks,reported_model_W:4.74e-15,arithmetic_units_100W:100/4.74e-15};
}
console.log(JSON.stringify(run(),null,2));
