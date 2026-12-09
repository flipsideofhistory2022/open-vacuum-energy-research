// ASTER-023 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},e=1.602176634e-19,me=9.1093837139e-31,eps0=8.8541878128e-12,hbar=6.582119569e-16,c=299792458,k=8.617333262145e-5;
 const einf=15.7,wp=3.14e13,wl=3.62e13,wt=3.39e13,gp=3.39e12,gph=5.65e11,m=.022*me;
 function idx(E,B,sgn){
  let w=E/hbar,wc=e*B/m,d=wt*wt-w*w,di=-gph*w,dp=w*(w-sgn*wc),dpi=w*gp;
  let re=einf*(1+(wl*wl-wt*wt)*d/(d*d+di*di)-wp*wp*dp/(dp*dp+dpi*dpi)),im=einf*(-(wl*wl-wt*wt)*di/(d*d+di*di)+wp*wp*dpi/(dp*dp+dpi*dpi));
  ck(im>0,"passive permittivity");let nr=Math.sqrt((Math.hypot(re,im)+re)/2),ni=im/(2*nr);ck(Math.abs(nr*nr-ni*ni-re)<1e-10*Math.max(1,Math.abs(re)),"root");
  return {nr,ni};
 }
 function mat(E,B){let a=idx(E,B,1),b=idx(E,B,-1),w=E/hbar,delta=w/c*(a.nr-b.nr),alpha=w/c*a.ni,beta=w/c*b.ni;return {delta,alpha,beta};}
 function tr(z,L,orientation=1){let a=Math.exp(-z.alpha*L),b=Math.exp(-z.beta*L),s=Math.sin(z.delta*L)*orientation,mid=(a*a+b*b)/4,d=a*b*s/2,F=mid+d,R=mid-d;ck(F>=-1e-15&&R>=-1e-15&&F+R<=1+1e-14,"passive");return {F,R};}
 // maximum at fixed phase in first half-cycle; choose orientation to make sine positive.
 function best(E,B,N){let z=mat(E,B),d=Math.abs(z.delta);if(d===0)return {F:0,L:0,iso:0,bound:0,feasible:false};let ori=Math.sign(z.delta),p0=Math.asin(.8),bound=Math.exp(-2*Math.min(z.alpha,z.beta)*p0/d);let best=null;
  // Feasibility exact scalar criterion D=sin(p)/cosh((alpha-beta)*p/d)>=.8.
  let a=Math.abs(z.alpha-z.beta)/d,fun=p=>Math.sin(p)/Math.cosh(a*p);
  let l=0,u=Math.PI/2;for(let i=0;i<55;i++){let t=(l+u)/2;if(Math.cos(t)-a*Math.sin(t)*Math.tanh(a*t)>0)l=t;else u=t;}let peak=(l+u)/2;
  if(fun(peak)<.8)return {F:0,L:0,iso:0,bound,feasible:false};
  l=0;u=peak;for(let i=0;i<55;i++){let t=(l+u)/2;if(fun(t)<.8)l=t;else u=t;}let pmin=u;l=peak;u=Math.PI;for(let i=0;i<55;i++){let t=(l+u)/2;if(fun(t)>=.8)l=t;else u=t;}let pmax=l;
  for(let j=0;j<=N;j++){let p=pmin+(pmax-pmin)*j/N,L=p/d,q=tr(z,L,ori);ck(q.R<=q.F/9+1e-12,"isolation");if(!best||q.F>best.F)best={...q,L,iso:10*Math.log10(q.F/Math.max(q.R,1e-300)),bound,feasible:true};}
  ck(best.F<=bound+1e-12,"analytic attenuation bound");return best;
 }
 function weight(E){let n=(T,v=0)=>1/Math.expm1((E-v)/(k*T)),H=n(350),lo=0,hi=E/7;for(let i=0;i<45;i++){let v=(lo+hi)/2,A=n(300,v);if(H-A-v*A*(1+A)/(k*300)>0)lo=v;else hi=v;}let v=(lo+hi)/2;return v*(H-n(300,v));}
 let lines=["ASTER-023: InSb circular-mode single-pass 45-degree analyzer screen; published theoretical parameter set, ideal matching; no measured circulator.","B_T E_meV | best F with R/F<=1/9 | R | thickness_um | optimistic F upper bound | feasible"];
 let cases=0,maxerr=0;
 for(let B of [.4,1,2,5])for(let E of [.02,.025,.03,.04,.06,.08,.1]){
  let a=best(E,B,500),b=best(E,B,2000);maxerr=Math.max(maxerr,Math.abs(a.F-b.F));ck(Math.abs(a.F-b.F)<1e-5,"grid refinement");let z=mat(E,B),rev=mat(E,-B);ck(Math.abs(z.delta+rev.delta)<1e-7&&Math.abs(z.alpha-rev.beta)<1e-7,"field reversal");
  lines.push([B,E*1000,b.F,b.R||0,b.L*1e6,b.bound].map(x=>x.toExponential(8)).join(" ")+" "+b.feasible);cases++;
 }
 lines.push("Band scan: B_T | fraction weighted spectral benchmark with feasible isolation | fraction also F>=.90 | weighted mean best F (zero if infeasible) | best fixed-thickness fraction of weight meeting both | thickness_um");
 for(let B of [.4,1,2,5]){
  let total=0,iso=0,pass=0,avg=0,rows=[];
  for(let i=0;i<400;i++){let E=.02+(i+.5)*.08/400,wt=weight(E),z=mat(E,B),b=best(E,B,500);total+=wt;iso+=b.feasible?wt:0;pass+=b.F>=.9?wt:0;avg+=wt*b.F;rows.push({wt,z});cases++;}
  let qbest=0,Lbest=0;
  for(let i=0;i<=800;i++){let L=1e-6*Math.exp(i*Math.log(100000)/800);for(let ori of [-1,1]){let q=0;for(let {wt,z} of rows){let t=tr(z,L,ori);if(t.F>=.9&&t.R<=t.F/9)q+=wt;}if(q>qbest){qbest=q;Lbest=L;}}}
  lines.push([B,iso/total,pass/total,avg/total,qbest/total,Lbest*1e6].map(x=>x.toExponential(8)).join(" "));
 }
 let zero=tr(mat(.05,0),1e-3);ck(Math.abs(zero.F-zero.R)<1e-14,"reciprocal zero field");
 let wpcalc=Math.sqrt(1.07e23*e*e/(m*eps0*einf));ck(Math.abs(wpcalc/wp-1)<.02,"plasma convention");
 lines.push("PASS "+cases+" spectral calculations; 28 thickness-grid refinement checks; max difference "+maxerr.toExponential(8)+"; zero-field reciprocity, field reversal, passivity and analytic upper bound.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
