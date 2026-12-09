// Run node models/theo_013_spectral_compare_20261209.js
function run(){
 const k=8.617333262145e-5,h=4.135667696e-15,e=1.602176634e-19,T=300,lo=.02,hi=.10;
 const ck=(x,m)=>{if(!x)throw Error(m)};
 function setup(th,N){
  const c=1-T/th,cap=Math.min(lo*.999,hi*c),w=(hi-lo)/(N*h),E=Array.from({length:N},(_,i)=>lo+(i+.5)*(hi-lo)/N),n=(g,t,v)=>1/Math.expm1((g-v)/(k*t)),hot=E.map(g=>n(g,th,0));
  const permutations=[[0,1,2],[1,0,2],[2,1,0],[0,2,1],[2,0,1],[1,2,0]];
  function calc(v1,v2,mode){
   let P=0,Q=0,S=0,counts=Array(6).fill(0);
   for(let i=0;i<N;i++){
    const g=E[i],o=[hot[i],n(g,T,v1),n(g,T,v2)],v=[0,v1,v2],tt=[th,T,T];
    const powers=permutations.map(a=>v1*(o[a[1]]-o[1])+v2*(o[a[2]]-o[2]));
    const choices=mode==="single"?[0,1]:mode==="broad"?[4]:mode==="recip"?[0,1,2,3]:[0,1,2,3,4,5];
    let j=choices[0];for(const a of choices)if(powers[a]>powers[j])j=a;
    const f=permutations[j].map((a,b)=>o[a]-o[b]),p=powers[j],q=-g*f[0],q1=(g-v1)*f[1],q2=(g-v2)*f[2],s=q1/T+q2/T-q/th;
    ck(Math.abs(q-p-q1-q2)<1e-12*g*Math.max(1,...o),"energy");ck(s>=-1e-13*g*Math.max(1,...o)/T,"entropy");
    P+=p*w;Q+=q*w;S+=s*w;counts[j]++;
   }
   return {P,Q,S,counts};
  }
  function opt(mode){
   let best={P:-Infinity,v1:0,v2:0},step=cap/50;
   function test(a,b){if(a<0||a>cap||b<0||b>a)return;const x=calc(a,b,mode);if(x.P>best.P)best={...x,v1:a,v2:b}}
   for(let i=0;i<=50;i++)for(let j=0;j<=(mode==="single"?0:i);j++)test(i*step,j*step);
   for(let l=0;l<5;l++){let a=best.v1,b=best.v2;step/=5;for(let i=-5;i<=5;i++)for(let j=mode==="single"?0:-5;j<=(mode==="single"?0:5);j++)test(a+i*step,b+j*step)}
   return best;
  }
  // Relax reciprocal bias to independent voltage per energy, an upper bound for any reciprocal two-port routing.
  let upper=0;
  for(let i=0;i<N;i++){const g=E[i],p=v=>v*(hot[i]-n(g,T,v));let a=0,b=c*g;for(let j=0;j<45;j++){let x=(2*a+b)/3,y=(a+2*b)/3;if(p(x)<p(y))a=x;else b=y}upper+=w*p((a+b)/2)}
  return {calc,opt,upper};
 }
 let lines=["Tc=300 K, 20-100 meV, one hot channel. Powers pW.","Th mode V1_mV V2_mV P_pW Q_pW efficiency_pct routing_bins(identity,H1,H2,12,forward,reverse)"];
 for(const th of [301,310,350,400]){
  const m=setup(th,240),fine=setup(th,960),r={};
  for(const mode of ["single","recip","broad","all"]){const x=m.opt(mode),y=fine.calc(x.v1,x.v2,mode);ck(Math.abs(x.P-y.P)/Math.max(1,y.P)<.0002,"convergence");r[mode]=y;lines.push([th,mode,x.v1*1000,x.v2*1000,y.P*e*1e12,y.Q*e*1e12,100*y.P/y.Q].map(v=>typeof v==="number"?v.toFixed(8):v).join(" ")+" "+y.counts.join(","))}
  ck(r.all.P>=r.recip.P&&r.all.P>=r.broad.P&&r.recip.P>=r.single.P,"nested choices");ck(r.recip.P<=fine.upper*(1+1e-10),"reciprocal bound");
  lines.push(`reciprocal relaxed upper bound ${ (fine.upper*e*1e12).toFixed(8)} pW; cascade vs optimized reciprocal ${(100*(r.all.P/r.recip.P-1)).toFixed(6)}%; cascade vs relaxed upper ${(100*(r.all.P/fine.upper-1)).toFixed(6)}%`);
 }
 const eq=setup(300,120).calc(0,0,"all");ck(eq.P===0&&eq.Q===0,"equilibrium");
 lines.push("PASS energy and entropy per spectral bin; 16 optimized cases with resolution checks, nested controls and relaxed reciprocal bound, equilibrium.");
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
