// ASTER-022 dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function calc(N,m,d,L){
  const w=Array.from({length:N},(_,k)=>Math.hypot(m,2*Math.sin(Math.PI*k/N))),X=w.reduce((s,x)=>s+1/(2*N*x),0),S=2*X,EA=1/(8*X),vmax=(Math.hypot(m,2)-m)/2;
  const cache=new Map(),cs=Array.from({length:d+L},(_,r)=>w.map((_,k)=>Math.cos(2*Math.PI*k*r/N)/N));
  function kern(t){if(cache.has(t))return cache.get(t);let co=w.map(x=>Math.cos(x*t)),si=w.map(x=>Math.sin(x*t)),out=cs.map(z=>{let a=0,b=0,c=0,f=0,p=0;for(let k=0;k<N;k++){a+=z[k]*w[k]**2*co[k];b+=z[k]*w[k]*si[k];c+=z[k]*co[k];f+=z[k]*w[k]*co[k]/(2*Math.sqrt(S));p-=z[k]*si[k]/(2*Math.sqrt(S));}return [a,b,c,f,p]});cache.set(t,out);return out;}

  const mv=(A,x)=>A.map(row=>dot(row,x));
  function chol(A){let n=A.length,L=Array.from({length:n},()=>Array(n).fill(0));
   for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let a=A[i][j];for(let k=0;k<j;k++)a-=L[i][k]*L[j][k];if(i===j){ck(a>1e-12,"pivot");L[i][j]=Math.sqrt(a);}else L[i][j]=a/L[j][j];}
   return r=>{let x=[];for(let i=0;i<n;i++){let a=r[i];for(let j=0;j<i;j++)a-=L[i][j]*x[j];x.push(a/L[i][i]);}for(let i=n-1;i>=0;i--){let a=x[i];for(let j=i+1;j<n;j++)a-=L[j][i]*x[j];x[i]=a/L[i][i];}return x;};
  }
  function opt(t1,t2,reverse=false,verify=false){
   let cols=[];for(let stage=0;stage<2;stage++)for(let p of [false,true])for(let j=0;j<L/2;j++)cols.push({site:d+j+((stage===0)!==reverse?0:L/2),p,t:stage?t2:t1});
   let G=cols.map(a=>cols.map(b=>{let z=kern(a.t-b.t)[Math.abs(a.site-b.site)];return a.p?(b.p?z[2]:-z[1]):(b.p?z[1]:z[0]);}));
   let r=cols.map(a=>kern(a.t)[a.site][a.p?4:3]),k=cols.map(a=>kern(a.t)[a.site][a.p?2:1]/(2*Math.sqrt(X)));
   if(t1===t2){let solve=chol(G);return [r,k].map(y=>{let x=solve(y),W=dot(x,y)/2/EA;return {values:[W,W,W,W,W],parts:[W,0]};});}
   let A=G.slice(0,L).map(x=>x.slice(0,L)),C=G.slice(0,L).map(x=>x.slice(L)),B=G.slice(L).map(x=>x.slice(L)),CT=B.map((_,i)=>C.map(row=>row[i])),solveB=chol(B),solveA=chol(A),Z=C.map(row=>solveB(row)),H=A.map((row,i)=>row.map((v,j)=>v-dot(Z[i],C[j]))),solveH=chol(H);
   return [r,k].map((y,kind)=>{
    let ra=y.slice(0,L),rb=y.slice(L),h=ra.map((v,i)=>v-dot(Z[i],rb)),u=solveH(h),greedy=solveA(ra),wmax=dot(ra,greedy)/2,center=h.map((v,i)=>v-dot(H[i],greedy)),norm=a=>dot(a,mv(A,a))/2;
    function candidate(a){let b=solveB(rb.map((v,i)=>v-dot(CT[i],a))),first=wmax-norm(a.map((v,i)=>v-greedy[i])),second=dot(b,mv(B,b))/2,W=first+second,x=[...a,...b];ck(Math.abs(W-dot(x,y)+dot(x,mv(G,x))/2)<1e-9,"stroke ledger");ck(W<=(kind?EA:EA/2)+1e-9&&second>=-1e-12,"energy bound");return {W:W/EA,parts:[first/EA,second/EA],x};}
    let free=candidate(u),gr=candidate(greedy),results=[];
    for(let budget of [0,.01,.1]){
      let cap=budget*EA,lambda=0,a=u,rad=wmax+cap;
      if(norm(u.map((v,i)=>v-greedy[i]))>rad){
       if(rad<1e-24){a=greedy;}else{
        const at=l=>chol(H.map((row,i)=>row.map((v,j)=>v+l*A[i][j])))(center);
        let lo=0,hi=1;while(norm(at(hi))>rad){hi*=2;ck(hi<1e18,"bracket");}
        for(let j=0;j<45;j++){let mid=(lo+hi)/2;if(norm(at(mid))>rad)lo=mid;else hi=mid;}
        lambda=hi;let delta=at(hi);a=greedy.map((v,i)=>v+delta[i]);
        let grad=center.map((v,i)=>v-dot(H[i],delta)-lambda*dot(A[i],delta));ck(Math.max(...grad.map(Math.abs))<1e-8&&Math.abs(lambda*(rad-norm(delta)))<1e-8,"KKT");
       }
      }
      let z=candidate(a);ck(z.parts[0]>=-budget-1e-10&&z.W>=gr.W-1e-9&&z.W<=free.W+1e-9,"feasible optimum");results.push(z);
    }
    ck(results[0].W<=results[1].W+1e-10&&results[1].W<=results[2].W+1e-10,"nested budgets");
    if(verify){for(let z of [results[0],free]){let E=0;for(let j=0;j<N;j++){let om=w[j],xr=kind?0:1/(2*om*Math.sqrt(S)),xi=0,pr=kind?1/(2*Math.sqrt(X)):0,pi=0;
      for(let i=0;i<cols.length;i++){let a=cols[i],phase=2*Math.PI*j*a.site/N,co=Math.cos(om*a.t),si=Math.sin(om*a.t),dx=-z.x[i]*(a.p?-si/om:co),dp=-z.x[i]*(a.p?co:om*si);xr+=dx*Math.cos(phase);xi+=dx*Math.sin(phase);pr+=dp*Math.cos(phase);pi+=dp*Math.sin(phase);}
      E+=(om**2*(xr*xr+xi*xi)+pr*pr+pi*pi)/(2*N);}
      ck(Math.abs(E+z.W*EA-(kind?EA:EA/2))<1e-9,"spectral ledger");}}
    return {values:[...results.map(z=>z.W),free.W,gr.W],parts:results[0].parts};
   });
  }
  let result=[];
  for(let a of [.5,.75,1.25]){
   let end=a*d/vmax,start=(d+L-1)/(10*vmax);if(start>end)continue;
   let sim=[0,0];for(let j=0;j<=16;j++){let t=start+(end-start)*j/16,z=opt(t,t);for(let k=0;k<2;k++)sim[k]=Math.max(sim[k],z[k].values[0]);}
   let best=[sim[0],sim[0],sim[0],sim[0],sim[0]],kick=sim[1],selected=null,parts=[sim[0],0];
   for(let reverse of [false,true])for(let j=0;j<8;j++){let t=start+(end-start)*j/8,z=opt(t,end,reverse);
    if(z[0].values[0]>best[0]+1e-12){selected={t,reverse};parts=z[0].parts;}
    for(let i=0;i<5;i++)best[i]=Math.max(best[i],z[0].values[i]);kick=Math.max(kick,z[1].values[0]);
   }
   if(selected){let z=opt(selected.t,end,selected.reverse,true);ck(Math.abs(z[0].values[0]-best[0])<1e-10,"selected");}
   result.push({a,sim:sim[0],best,kick,parts});
  }return result;
 }
 let lines=["ASTER-022: two-stroke recovery, signed first-stroke input caps as fraction EA; same schedule library includes all simultaneous times.","m d L deadline | simultaneous | cap0 | cap.01 | cap.1 | unlimited | greedy | independently optimized kick cap0 | first/EA cap0 | second/EA cap0"];
 let n=0,err=0,wins=[0,0,0,0,0],maxgain=0,rep=null;
 for(let m of [.01,.2,1])for(let d of [4,8,16])for(let L of [4,8,16]){
  let a=calc(256,m,d,L),b=calc(512,m,d,L);for(let i=0;i<b.length;i++){let x=a[i],y=b[i],e=Math.max(Math.abs(x.sim-y.sim),...x.best.map((v,j)=>Math.abs(v-y.best[j])),Math.abs(x.kick-y.kick));err=Math.max(err,e);ck(e<.0002,"finite size");n++;
   for(let j=0;j<5;j++)wins[j]+=y.best[j]>y.sim+1e-9;
   let gain=y.best[0]-y.sim;if(gain>maxgain){maxgain=gain;rep=[m,d,L,y.a,y.sim,...y.best,y.kick,...y.parts];}
   if(m===.01||d===8&&L===8)lines.push([m,d,L,y.a,y.sim,...y.best,y.kick,...y.parts].map(x=>x.toExponential(8)).join(" "));}
 }
 lines.push("Largest absolute cap0 gain: "+(rep?rep.map(x=>x.toExponential(8)).join(" "):"none"));
 lines.push("PASS "+n+" paired schedule libraries; strict improvements cap0/.01/.1/unlimited/greedy "+wins.join("/")+"; max absolute ring difference "+err.toExponential(8)+".");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
