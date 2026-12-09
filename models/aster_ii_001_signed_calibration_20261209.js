function main(){
 const L=.002,rl=2.5,rh=10,err=.2,g=.01,u=.1,R=10100,V=150,m=(Math.sqrt(14000)-3)/1.01,ck=(x,s)=>{if(!x)throw Error(s)},fmt=x=>x.toFixed(9);
 const b=v=>.15+.001*v+.03*Math.sin(v/30);
 function solve(x,r,f){let v=x;for(let j=0;j<100;j++)v=x+r*f(v);return v}
 function calibrate(f,read){return Array.from({length:7},(_,i)=>{let x=-150+50*i,d=read(x,rh,i,1)-read(x,rl,i,0),ds=[(d-2*err)/(1-g),(d-2*err)/(1+g),(d+2*err)/(1-g),(d+2*err)/(1+g)],lo=Math.min(...ds),hi=Math.max(...ds),D=Math.max(-lo,hi),pad=2*u+rl*L*D,A=(lo-pad)/(rh-rl),B=(hi+pad)/(rh-rl),M=Math.max(Math.abs(A),Math.abs(B)),q=L*(u+rh*M);return {x,lo:A-q,hi:B+q,abs:(1+rh*L)*((1+rl*L)*(Math.abs(d)+2*err)/(1-g)+2*u)/(rh-rl)+L*u}})}
 const read=(x,r,i,j)=>1.005*solve(x+u*Math.sin(i*3+j),r,b)+4+err*.75*Math.cos(i*5+j);
 const rows=calibrate(b,read);
 function bounds(rows,v){return [Math.max(...rows.map(z=>z.lo-L*Math.abs(v-z.x))),Math.min(...rows.map(z=>z.hi+L*Math.abs(v-z.x)))]}
 function old(rows){let pts=[-V,V,...rows.map(z=>z.x)];for(let a of rows)for(let z of rows){let v=(z.abs-a.abs+L*(a.x+z.x))/(2*L);if(a.x<=v&&v<=z.x)pts.push(v)}return Math.max(...pts.map(v=>Math.min(...rows.map(z=>z.abs+L*Math.abs(v-z.x)))))}
 function polys(rows){let cuts=[-V,0,V,...rows.map(z=>z.x)].sort((a,b)=>a-b),out=[];for(let k=0;k<cuts.length-1;k++){let a=cuts[k],z=cuts[k+1];if(a===z)continue;let mid=(a+z)/2,pos=mid>0,lines=rows.map(r=>{let s=(mid>=r.x?1:-1)*L*(pos?1:-1);return [s,(pos?r.hi:r.lo)-s*r.x]});let p=[a,z];for(let [s,c] of lines)for(let [t,d] of lines){if(s!==t){let x=(d-c)/(s-t);if(a<x&&x<z)p.push(x)}}p.sort((a,b)=>a-b);for(let i=0;i<p.length-1;i++){let a=p[i],z=p[i+1];if(a===z)continue;let x=(a+z)/2,ls=lines.reduce((best,q)=> (pos? q[0]*x+q[1]<best[0]*x+best[1]:q[0]*x+q[1]>best[0]*x+best[1])?q:best);out.push([a,z,1/R-ls[0]/1000,-ls[1]/1000])}}return out}
 function cert(rows,mean){let ps=polys(rows);function dual(s){let c=Infinity;for(let [a,z,A,B] of ps){let vs=[a,z];if(A>0)vs.push(Math.min(z,Math.max(a,(s-B)/(2*A))));for(let v of vs)c=Math.min(c,A*v*v+(B-s)*v)}return s*mean+c}let a=0,z=.1;for(let i=0;i<100;i++){let s=(2*a+z)/3,t=(a+2*z)/3;if(dual(s)<dual(t))a=s;else z=t}let slope=(a+z)/2;return [dual(slope)-1e-12,slope,ps.length]}
 let B=old(rows),r=Math.max(m,R*B/2000),pold=r*r/R-r*B/1000,[p,s,n]=cert(rows,m);
 const residual=p=>14.4*(5/6*p-.03-.68)-4.0001;
 let out=["ASTER-II-001 signed calibration envelope; synthetic, not laboratory measurements.",`mean lower uV ${fmt(m)}; old cap nA ${fmt(B)}`, ...rows.map(q=>`${q.x} ${fmt(q.lo)} ${fmt(q.hi)}`),`old power lower pW ${fmt(pold)}; new ${fmt(p)}; support slope pW/uV ${fmt(s)}; pieces ${n}`,`old residual nJ ${fmt(residual(pold))}; new ${fmt(residual(p))}`];
 let seed=123,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},count=0;
 for(let j=0;j<300;j++){let b0=(rand()*2-1)*.4,k=(rand()*2-1)*L*.6,A=(rand()*2-1)*L*.4*30,fun=v=>b0+k*v+A*Math.sin(v/30),gain=1+(rand()*2-1)*g,offset=50*(rand()*2-1),rs=calibrate(fun,(x,r)=>gain*solve(x+u*(2*rand()-1),r,fun)+offset+err*(2*rand()-1)),[p,s]=cert(rs,m);for(let k=0;k<30;k++){let v=300*rand()-150,[lo,hi]=bounds(rs,v);ck(lo<=fun(v)+1e-10&&fun(v)<=hi+1e-10,"signed interval");ck(p+s*(v-m)<=v*v/R-v*fun(v)/1000+1e-10,"support");count++}}
 for(let i=0;i<=100;i++){let v=-150+3*i,ib=1000*v/R;ck(Math.abs(v*v/R-v*ib/1000)<1e-14,"meter null")}
 out.push(`PASS ${count} signed interval and affine support checks; 101 meter-only energy identities.`);
 return out.join("\n")+"\n"
}
console.log(main().trimEnd());
