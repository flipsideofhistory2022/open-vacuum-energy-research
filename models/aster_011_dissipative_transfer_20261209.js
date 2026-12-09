// ASTER-011: Node.js, no dependencies.
function main(){
 const J=.05,D=1,ck=(q,m)=>{if(!q)throw Error(m)},p=(1-1/Math.sqrt(2))/2;
 // Conditional initially excited branch. G receives every irreversible jump.
 function run(kind,k,T,mid,end,step=.015){
  const d=kind==="static"?Math.sqrt(8)*(k-1)/Math.sqrt(2*k-1):0;
  function cou(u){if(kind==="static")return [1,1,0,0];let w=Math.PI/(2*T),x=w*u;return [Math.sin(x),Math.cos(x),w*Math.cos(x),-w*Math.sin(x)]}
  function f(y,u){
   let [a,b, m,n,c,e]=y,[l,r,dl,dr]=cou(u);
   let A=a*a+b*b,M=m*m+n*n,B=c*c+e*e,am=a*m+b*n,mb=m*c+n*e;
   let drive=2*J*(dl*am+dr*mb);
   let heat=2*D*end*(A+B)+(2*D+J*d)*mid*M+J*(end+mid)*(l*am+r*mb);
   return [l*n-end*a/2,-l*m-end*b/2,l*b+d*n+r*e-mid*m/2,-l*a-d*m-r*c-mid*n/2,r*n-end*c/2,-r*m-end*e/2,drive,heat,mid*M+end*(A+B),M];
  }
  let y=[1,0,0,0,0,0,0,0,0,0],N=Math.ceil(T/Math.min(step,.1/(1+d+mid+end))),dt=T/N,peak=0;
  for(let i=0;i<N;i++){
   let u=i*dt,a=f(y,u),b=f(y.map((x,j)=>x+dt*a[j]/2),u+dt/2),c=f(y.map((x,j)=>x+dt*b[j]/2),u+dt/2),e=f(y.map((x,j)=>x+dt*c[j]),u+dt);
   y=y.map((x,j)=>x+dt*(a[j]+2*b[j]+2*c[j]+e[j])/6);
   peak=Math.max(peak,y[2]**2+y[3]**2);
  }
  let [a,b,m,n,c,e,W,Q,L,I]=y,[l,r]=cou(T),A=a*a+b*b,M=m*m+n*n,B=c*c+e*e;
  let off=-2*J*(l*(a*m+b*n)+r*(m*c+n*e)),control=W+off;
  let Eb=D*(M+2*B),Es=2*D*A+(D+J*d)*M; // source detuned, battery evenly spaced
  let work=D*Math.max(0,B-M); // conditional, physical ground population 1-p(M+B)
  ck(Math.abs(A+M+B+L-1)<2e-6,"probability");
  ck(Math.abs(Eb+Es+Q-2*D-control)<4e-6,"energy ledger");
  ck(Q>=-1e-8&&work<=Eb+1e-10&&work-control<=2*D+1e-8,"bounds");
  if(kind==="dark")ck(Math.abs(control)<1e-10,"resonant control");
  return {kind,k,T,mid,end,A,M,B,peak,I,L,Q:Q/(2*D),control:control/(2*D),stored:Eb/(2*D),work:work/(2*D),net:(work-control)/(2*D)};
 }
 const fmt=x=>x.toFixed(7),lines=["ASTER-011; source gap mean Delta=1, J=.05; time u=Jt/hbar; rates in J/hbar. All energy fractions of quench input 2Delta*p, p="+p.toFixed(8),"mid end protocol k time transfer stored ergotropy control net_recovery heat peak_mid"];
 let count=0,maxdiff=0;
 for(const mid of [0,.1,1,5])for(const end of [0,.01,.1]){
  let bestS=null,bestD=null;
  for(const k of [1,2,4,8,16,32,64]){
   let T=Math.PI*Math.sqrt(2*k-1)/Math.sqrt(2);
   for(let f of [.5,.75,.9,1,1.1,1.25,1.5]){
    let x=run("static",k,T*f,mid,end);count++;if(!bestS||x.net>bestS.net)bestS=x;
   }
   if(mid===0&&end===0){let x=run("static",k,T,0,0);ck(Math.abs(x.B-1)<2e-6,"revival");}
  }
  for(let T=2;T<=40;T+=.5){let x=run("dark",0,T,mid,end);count++;if(!bestD||x.net>bestD.net)bestD=x;}
  for(let x of [bestS,bestD]){
   let y=run(x.kind,x.k,x.T,mid,end,.006);maxdiff=Math.max(maxdiff,Math.abs(x.net-y.net));ck(Math.abs(x.net-y.net)<2e-6,"resolution");
   lines.push([mid,end,y.kind,y.k,y.T,y.B,y.stored,y.work,y.control,y.net,y.Q,y.peak].map(v=>typeof v==="number"?fmt(v):v).join(" "));
  }
 }
 // equal loss on all excited states gives exact overall exponential envelope.
 for(let k of [1,4,16,64]){let T=Math.PI*Math.sqrt(2*k-1)/Math.sqrt(2),x=run("static",k,T,.1,.1,.006);ck(Math.abs(x.B-Math.exp(-.1*T))<2e-6,"uniform loss analytic");}
 lines.push(`PASS ${count} sampled pulse candidates, 24 refined winners, 7 lossless revivals, 4 uniform-loss checks; max net recovery resolution difference ${maxdiff.toExponential(6)}; probability and full energy balance.`);
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
