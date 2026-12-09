// Node.js dependency free
function run(){
const ck=(x,m)=>{if(!x)throw Error(m)},add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],abs=a=>a[0]*a[0]+a[1]*a[1],div=(a,b)=>{let v=abs(b);return [(a[0]*b[0]+a[1]*b[1])/v,(a[1]*b[0]-a[0]*b[1])/v]},scale=(a,s)=>a.map(v=>v*s),exp=a=>[Math.exp(a[0])*Math.cos(a[1]),Math.exp(a[0])*Math.sin(a[1])],one=[1,0],hc=197.3269804;
const Pd=[9.72,.330,.008,[[.649,2.950,.336],[.121,.555,.501],[.638,4.621,1.659],[.453,3.236,5.715]]],Al=[14.98,.523,.047,[[.227,.333,.162],[.050,.312,1.544],[.166,1.351,1.808],[.030,3.382,3.473]]];
function index(E,M){let [wp,f,g,osc]=M,z=sub(one,div([wp*wp*f,0],[E*E,E*g]));for(let [f,g,w] of osc)z=add(z,div([wp*wp*f,0],[w*w-E*E,-g*E]));ck(z[1]>0,"passive epsilon");let n=Math.sqrt((Math.hypot(...z)+z[0])/2);return [n,z[1]/(2*n)]}
function film(E,M,L,n){let N=index(E,M),r=div(sub([n,0],N),add([n,0],N)),p=exp([-N[1]*E*L/hc,N[0]*E*L/hc]),p2=mul(p,p),r2=mul(r,r),den=sub(one,mul(r2,p2));return {r:div(mul(r,sub(one,p2)),den),t:div(mul(sub(one,r2),p),den)}}
function stack(E,L,d,n){let a=film(E,Pd,L,n),b=film(E,Al,150,n),p=exp([0,E*n*d/hc]),q=mul(p,p),den=sub(one,mul(mul(a.r,b.r),q)),r=add(a.r,div(mul(mul(mul(a.t,a.t),b.r),q),den)),t=div(mul(mul(a.t,b.t),p),den);let T=abs(t),R=abs(r),A=1-R-T;ck(A>=-1e-12,"stack passivity");return {R,T,A,r,delta:abs(sub(r,a.r))}}
let lines=["Theo 031: real-frequency normal incidence, symmetric lossless n embedding, bulk LD Pd and Al films, not actual full junction or vacuum LDOS.","E_eV Pd_R Pd_T Pd_A Al_R | R33 R79 R230 R1100 | mirror-induced squared amplitude change at 33 nm"];
for(let E of [.1,.2,.5,1,2,3,3.3]){let a=film(E,Pd,8.3,1.52),b=film(E,Al,150,1.52),q=[33,79,230,1100].map(d=>stack(E,8.3,d,1.52));lines.push([E,abs(a.r),abs(a.t),1-abs(a.r)-abs(a.t),abs(b.r),...q.map(v=>v.R),q[0].delta].map(v=>v.toFixed(9)).join(" "))}
let count=0,contrasts=0;
for(let n of [1.45,1.52,1.6])for(let L of [4,8.3,12])for(let j=0;j<321;j++){let E=.1+j*.01,a=film(E,Pd,L,n),R=abs(a.r),T=abs(a.t);ck(R+T<=1+1e-12,"film passivity");let z=film(E,Pd,0,n);ck(abs(z.r)<1e-20&&Math.abs(abs(z.t)-1)<1e-12,"zero thickness");let ds=[33,79,230,1100].map(d=>stack(E,L,d,n));let x=stack(E,L,33+Math.PI*hc/(n*E),n);ck(Math.abs(x.R-ds[0].R)<1e-12,"phase period");if(ds[0].R<ds[1].R&&ds[1].R>ds[2].R||ds[0].R>ds[1].R&&ds[1].R<ds[2].R)contrasts++;count++}
function avg(N,n,L){let v=0,r=[0,0,0,0];for(let i=0;i<N;i++){let E=.1+(i+.5)*3.2/N;v+=abs(film(E,Pd,L,n).t)/N;for(let [j,d] of [33,79,230,1100].entries())r[j]+=stack(E,L,d,n).R/N;}return [v,...r]}
for(let n of [1.45,1.52,1.6])for(let L of [4,8.3,12]){let a=avg(1600,n,L),b=avg(3200,n,L);ck(a.every((v,i)=>Math.abs(v-b[i])<1e-5),"quadrature");lines.push(`flat energy average n=${n} L=${L}: ${b.map(x=>x.toFixed(8)).join(" ")}`)}
lines.push(`PASS ${count} spectral film/stack/phase checks, ${contrasts} nonmonotonic first-three-thickness examples, 9 paired averages.`);return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
