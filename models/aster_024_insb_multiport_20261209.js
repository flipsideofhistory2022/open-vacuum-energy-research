// ASTER-024 dependency-free Node.js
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

 const h=4.135667696e-15,scale=e*1e12/h,Th=350,Tc=300,cc=1-Tc/Th;
 function modes(E,B,L,ori=1){let z=mat(E,B),a=Math.exp(-z.alpha*L),b=Math.exp(-z.beta*L),p=z.delta*L/2;
  const t=j=>{let u=p+2*Math.PI*j/3,v=-u,re=-1+(a+b)*Math.cos(u),im=(a-b)*Math.sin(u);return (re*re+im*im)/9;};
  let F=t(ori),R=t(-ori),ref=t(0),loss=(2-a*a-b*b)/3;
  ck(Math.abs(F+R+ref+loss-1)<1e-12&&loss>=-1e-15,"row sum");
  return {F,R,ref,loss};
 }
 const n=(E,T,v=0)=>1/Math.expm1((E-v)/(k*T));
 function rows(N,B,L,ori){return Array.from({length:N},(_,i)=>{let E=.02+(i+.5)*.08/N;return {E,H:n(E,Th),C:n(E,Tc),...modes(E,B,L,ori)};});}
 function calc(rows,a,b,bypass=true,check=false,eq=false){let P=0,Q=0,Qc=0,lossHeat=0,used=0;for(let z of rows){let {E,C,F,R,loss}=z,H=eq?C:z.H,A=n(E,Tc,a),D=n(E,Tc,b),U=a*(H-A),V=b*(H-D);
  let jh=F*(D-H)+R*(A-H)+loss*(C-H),j1=F*(H-A)+R*(D-A)+loss*(C-A),j2=F*(A-D)+R*(H-D)+loss*(C-D),jl=loss*(H+A+D-3*C);
  let p=a*j1+b*j2,q=-E*jh,l=E*jl,qr=(E-a)*j1+(E-b)*j2+l;
  if(check){ck(Math.abs(jh+j1+j2+jl)<1e-10&&Math.abs(q-p-qr)<1e-10,"ledger");ck((eq?0:cc)*q-p>=-1e-12,"entropy");if(eq)ck(Math.abs(p)+Math.abs(q)+Math.abs(l)<1e-12,"equilibrium");}
  if(bypass){if(Math.max(0,U,V)>=p){if(U>=V&&U>0){p=U;q=E*(H-A);}else if(V>0){p=V;q=E*(H-D);}else{p=q=0;}l=0;qr=q-p;}else used++;}
  else used++;
  P+=p;Q+=q;Qc+=qr;lossHeat+=l;
 }let f=.08/rows.length*scale;return {P:P*f,Q:Q*f,Qc:Qc*f,loss:lossHeat*f,used:used/rows.length,a,b};}
 function optimize(rows,bypass=true,seed=null){let best={P:-Infinity},cap=.014285714285714; // 100 meV Carnot bias
  function test(a,b){if(a<0||b<0||b>a||a>cap)return;let z=calc(rows,a,b,bypass);if(z.P>best.P)best=z;}
  for(let i=0;i<=16;i++)for(let j=0;j<=i;j++)test(cap*i/16,cap*j/16);
  if(seed)test(seed.a,seed.b);
  let d=cap/16;for(let i=0;i<4;i++){let {a,b}=best;d/=3;for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)test(a+x*d,b+y*d);}
  return best;
 }
 function relaxed(N){let p=0;for(let i=0;i<N;i++){let E=.02+(i+.5)*.08/N,H=n(E,Th),l=0,u=cc*E;for(let j=0;j<48;j++){let v=(l+u)/2,A=n(E,Tc,v);if(H-A-v*A*(1+A)/(k*Tc)>0)l=v;else u=v;}let v=(l+u)/2;p+=v*(H-n(E,Tc,v));}return p*.08/N*scale;}
 function ideal(N,dir){return rows(N,0,0,1).map(x=>({...x,F:dir?1:0,R:0,loss:0,ref:dir?0:1}));}
 let reciprocal=optimize(ideal(800,false)),directional=optimize(ideal(800,true)),upper=relaxed(800);
 let lines=["ASTER-024: hypothetical DFT three-port architecture with InSb circular propagation and ideal phase-reference channel. One hot mode; 20-100 meV; 350/300 K.","ideal reciprocal "+reciprocal.P.toFixed(8)+" pW; ideal directional "+directional.P.toFixed(8)+" pW; relaxed reciprocal "+upper.toFixed(8)+" pW","B_T | best router-only pW | L_um | orientation | best bypass-enabled pW | L_um | orientation | fraction bins router | hot heat pW | loss heat pW"];
 let count=0,maxerr=0;
 for(let field of [.4,1,2,5]){
  let best=[{P:-Infinity},{P:-Infinity}],R=rows(200,field,0,1);
  for(let j=0;j<=48;j++){let L=1e-6*Math.exp(j*Math.log(1000)/48);for(let ori of [-1,1]){let rr=rows(200,field,L,ori);for(let k=0;k<2;k++){let a=optimize(rr,!!k,reciprocal);if(a.P>best[k].P)best[k]={...a,L,ori};}count++;}}
  let fine=best.map((z,i)=>{let rr=rows(1600,field,z.L,z.ori),a=optimize(rr,!!i,z),v=calc(rr,a.a,a.b,!!i,true);maxerr=Math.max(maxerr,Math.abs(v.P-z.P));return {...v,L:z.L,ori:z.ori};});
  let [a,b]=fine;ck(b.P>=reciprocal.P-.1,"bypass fallback");
  lines.push([field,a.P,a.L*1e6,a.ori,b.P,b.L*1e6,b.ori,b.used,b.Q,b.loss].map(x=>x.toExponential(8)).join(" "));
 }
 // exact dilation balance and ideal circulator reference; frequency-by-frequency tests.
 let checks=0;for(let field of [0,.4,1,2,5])for(let L of [0,1e-6,20e-6,100e-6])for(let ori of [-1,1]){
  let rr=rows(160,field,L,ori);calc(rr,0,0,false,true,true);
  for(let [a,b] of [[.01,.005],[.012,.012],[0,0],[.014,.001]])calc(rr,a,b,false,true);
  for(let z of rr){let rev=modes(z.E,-field,L,ori);ck(Math.abs(z.F-rev.R)<1e-12&&Math.abs(z.loss-rev.loss)<1e-12,"field reversal");if(field===0)ck(Math.abs(z.F-z.R)<1e-12,"reciprocity");checks++;}
 }
 lines.push("PASS "+count+" thickness/orientation libraries; "+checks+" spectral field reversal/reciprocity checks plus equilibrium, flux, first-law and entropy tests; max coarse/fine optimum difference "+maxerr.toExponential(8)+" pW.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
