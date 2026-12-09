// ASTER-025 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},k=8.617333262145e-5,h=4.135667696e-15,scale=1.602176634e-7/h,Th=350,Tc=300,c=1-Tc/Th,cap=.1*c;
 const n=(E,T,v=0)=>1/Math.expm1((E-v)/(k*T));
 function scat(E,E0,g,l,sign=1){let d=sign*g/Math.sqrt(3),G=g*(1+l);
  function s(x){let den=G*G+x*x;return [1-2*g*G/den,-2*g*x/den];}
  let a=s(E-E0-d),b=s(E-E0+d);
  function T(j){let p=j*2*Math.PI/3,u=Math.cos(p),v=Math.sin(p);return ((1+(a[0]+b[0])*u+(b[1]-a[1])*v)**2+((a[1]+b[1])*u+(a[0]-b[0])*v)**2)/9;}
  let F=T(-1),R=T(1),ref=T(0),loss=(2-a[0]**2-a[1]**2-b[0]**2-b[1]**2)/3;
  ck(Math.abs(F+R+ref+loss-1)<1e-12&&loss>=-1e-14,"passive");return {F,R,ref,loss};
 }
 function prep(N,E0,g,l,ideal=false){let w=.08/N*scale;return Array.from({length:N},(_,i)=>{let E=.02+(i+.5)*.08/N;return {E,H:n(E,Th),C:n(E,Tc),w,...(ideal?{F:0,R:0,loss:0}:scat(E,E0,g,l))};});}
 function routes(rows,a,b,check=false,eq=false){return rows.map(z=>{let {E,C,F,R,loss,w}=z,H=eq?C:z.H,A=n(E,Tc,a),D=n(E,Tc,b);
  let jh=F*(D-H)+R*(A-H)+loss*(C-H),j1=F*(H-A)+R*(D-A)+loss*(C-A),j2=F*(A-D)+R*(H-D)+loss*(C-D),jl=loss*(H+A+D-3*C);
  let p=w*(a*j1+b*j2),q=-w*E*jh,heat=w*((E-a)*j1+(E-b)*j2+E*jl);
  if(check){ck(Math.abs(jh+j1+j2+jl)<1e-12&&Math.abs(q-p-heat)<1e-8,"ledger");ck((eq?0:c)*q-p>=-1e-9,"entropy");if(eq)ck(p===0&&q===0,"eq");}
  return [[0,0],[w*a*(H-A),w*E*(H-A)],[w*b*(H-D),w*E*(H-D)],[p,q]];
 });}
 function fixed(rows,a,b,B,check=false){let rr=routes(rows,a,b,check);function choose(l){let P=0,Q=0,used=0;for(let row of rr){let best=0;for(let j=1;j<4;j++)if(row[j][0]-l*row[j][1]>row[best][0]-l*row[best][1])best=j;P+=row[best][0];Q+=row[best][1];used+=best===3;}return {P,Q,used:used/rr.length};}
  let L=choose(0);if(L.Q<=B)return {...L,a,b};let lo=0,hi=c,H=choose(hi);ck(H.Q<=B,"dual bracket");for(let i=0;i<24;i++){let m=(lo+hi)/2,z=choose(m);if(z.Q>B){lo=m;L=z;}else{hi=m;H=z;}}
  let f=(B-H.Q)/(L.Q-H.Q),P=f*L.P+(1-f)*H.P,dual=H.P+hi*(B-H.Q);ck(f>=-1e-12&&f<=1+1e-12&&dual>=P-1e-7&&dual-P<.001,"duality");return {P,Q:B,used:f*L.used+(1-f)*H.used,a,b};
 }
 function opt(rows,B,seed=[]){let best={P:-Infinity};function test(a,b){if(b<0||a<b||a>cap)return;let z=fixed(rows,a,b,B);if(z.P>best.P)best=z;}
  for(let z of seed)test(z.a,z.b);for(let i=0;i<=10;i++)for(let j=0;j<=i;j++)test(cap*i/10,cap*j/10);
  let d=cap/10;for(let i=0;i<4;i++){let {a,b}=best;d/=3;for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)test(a+x*d,b+y*d);}return best;
 }
 function upper(rows,B){function support(l){let P=0,Q=0;for(let {E,H,w} of rows){let a=l*E,b=c*E;for(let i=0;i<45;i++){let v=(a+b)/2,A=n(E,Tc,v);if(H-A-(v-l*E)*A*(1+A)/(k*Tc)>0)a=v;else b=v;}let v=(a+b)/2,j=w*(H-n(E,Tc,v));P+=v*j;Q+=E*j;}return {Q,U:P+l*(B-Q)};}
 let z=support(0);if(z.Q<=B)return z.U;let lo=0,hi=c;for(let j=0;j<32;j++){let m=(lo+hi)/2;if(support(m).Q>B)lo=m;else hi=m;}return support((lo+hi)/2).U;}
 let lines=["ASTER-025: split-resonance three-port, 350/300 K, 20-100 meV, ideal optional spectral bypass; rates in energy HWHM, no calibrated material.","cap_pW | loss/external | best E0_meV | ext HWHM_meV | optimized P_pW | reciprocal P_pW | relaxed reciprocal bound pW | router bin fraction | Q_pW | center F | center R | center loss"];
 let count=0,maxerr=0;
 for(let B of [5000,9000]){
  let coarse=prep(160,0,1,0,true),fine=prep(1280,0,1,0,true),base=opt(coarse,B),rec=opt(fine,B,[base]),bound=upper(fine,B);
  for(let l of [0,.03,.1,.3,1]){
   let best={P:-Infinity};for(let E0 of [.035,.05,.065,.08])for(let g of [.001,.004,.01,.02]){
    let rr=prep(160,E0,g,l),v=opt(rr,B,[base]);if(v.P>best.P+1e-10)best={...v,E0,g};count++;
   }
   let rr=prep(1280,best.E0,best.g,l),z=opt(rr,B,[best,rec]),v=fixed(rr,z.a,z.b,B,true),t=scat(best.E0,best.E0,best.g,l);maxerr=Math.max(maxerr,Math.abs(v.P-best.P));ck(v.P>=rec.P-1e-7&&v.P<=B*c+1e-7,"comparison");
   lines.push([B,l,best.E0*1000,best.g*1000,v.P,rec.P,bound,v.used,v.Q,t.F,t.R,t.loss].map(x=>x.toExponential(9)).join(" "));
  }
 }
 let tests=0;for(let l of [0,.03,.1,.3,1])for(let g of [.001,.004,.01,.02])for(let x of [-5,-1,0,1,5]){
  let E0=.06,E=E0+x*g,a=scat(E,E0,g,l),b=scat(E,E0,g,l,-1);ck(Math.abs(a.F-b.R)<1e-12&&Math.abs(a.loss-b.loss)<1e-12,"reversal");if(l===0&&x===0)ck(Math.abs(a.F-1)<1e-12,"ideal center");tests++;
 }
 routes(prep(160,.05,.004,.1),0,0,true,true);
 lines.push("PASS "+count+" design/heat-cap libraries; "+tests+" spectral controls; equilibrium, loss return, first law, entropy, heat-cap duality; max coarse/fine selected power change "+maxerr.toExponential(9)+" pW.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
