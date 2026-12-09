// Node.js, dependency-free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0),entropy=p=>-sum(p.map(x=>x>0?x*Math.log(x):0));
 function metrics(p,ratio=1){
 const n=sum(p.map((v,k)=>v*k)),s=p.slice().sort((a,b)=>b-a),pass=sum(s.map((v,k)=>v*k));
 const N=p.length-1,energies=[];for(let i=0;i<=N;i++)for(let j=0;j<=N;j++)energies.push(i+ratio*j);energies.sort((a,b)=>a-b);
 const jointPass=sum(s.map((v,k)=>v*energies[k])),E=(1+ratio)*n,W=E-jointPass,local=(1+ratio)*(n-pass);
 ck(W>=local-1e-10&&W<=E+1e-10&&W>=Math.max(1,ratio)*n-1e-10,"work bounds");
 return {n,E,W,local,pass,jointPass,entropy:entropy(p)};
 }
 function sim(N,steps){
 let y=Array(N+1).fill(0);y[0]=1;const c=Array.from({length:N},(_,k)=>(k+1)*Math.sqrt((N-k)/Math.max(1,N))),dt=4/steps;
 const rhs=a=>a.map((_,k)=>(k?c[k-1]*a[k-1]:0)-(k<N?c[k]*a[k+1]:0)),add=(a,b,h)=>a.map((x,k)=>x+h*b[k]);
 let rows=[];
 for(let i=0;i<=steps;i++){
 if(i%(steps/400)===0){let p=y.map(x=>x*x),s=sum(p);ck(Math.abs(s-1)<2e-8,"norm");p=p.map(x=>x/s);let z=metrics(p),pump=sum(p.map((v,k)=>v*(N-k)));
 ck(Math.abs(pump+z.n-N)<1e-12&&pump>=0&&z.n<=N+1e-10,"number");for(let r of [.25,1,4]){let a=metrics(p,r);ck(Math.abs((1+r)*pump+a.E-(1+r)*N)<1e-10,"bare energy")}
 if(N===1)ck(Math.abs(p[1]-Math.sin(i*dt)**2)<2e-9,"analytic N=1");
 rows.push({t:i*dt,...z,p});}
 if(i===steps)break;
 let a=rhs(y),b=rhs(add(y,a,dt/2)),c1=rhs(add(y,b,dt/2)),d=rhs(add(y,c1,dt));y=y.map((x,k)=>x+dt*(a[k]+2*b[k]+2*c1[k]+d[k])/6);
 }return rows;
 }
 const lines=["Theo 029: finite resonant quantized pump, initial |N,0,0>; energies in hbar*omega_s, omega_i=omega_s, omega_p=2omega_s; tau=g*sqrt(max(1,N))*t.","N | peak sampled depletion | tau | joint W/(2N) | separate W/(2N) | paired maximum abs error | passive-marginal nonzero joint sample count"];
 let maxErr=0,counts=0,passive=0;
 for(let N of [0,1,2,4,8,16,32]){let a=sim(N,4000),b=sim(N,8000),err=0,count=0;for(let i=0;i<b.length;i++){let z=b[i];err=Math.max(err,Math.abs(a[i].n-z.n),Math.abs(a[i].W-z.W),Math.abs(a[i].local-z.local));if(z.local<1e-9&&z.W>1e-6)count++;ck(z.W<=2*N+1e-9,"pump budget");if(N===0)ck(z.E===0&&z.W===0,"vacuum");}ck(err<2e-6,"refinement");let peak=b.reduce((x,y)=>y.n>x.n?y:x);lines.push([N,peak.n/Math.max(1,N),peak.t,peak.W/(2*Math.max(1,N)),peak.local/(2*Math.max(1,N)),err,count].map(x=>x.toExponential(9)).join(" "));counts+=b.length;passive+=count;maxErr=Math.max(maxErr,err);}
 const p=[.75,.25],z=metrics(p),prod=[.5625,.1875,.1875,.0625];ck(Math.abs(z.W-.25)<1e-12&&z.local===0,"correlation example");ck(prod[0]>=prod[1]&&prod[1]>=prod[2]&&prod[2]>=prod[3],"product passive");
 lines.push("Exact N=1 example p_pair=.25 at tau=pi/6: pair energy="+z.E+" joint ergotropy="+z.W+" separate ergotropy="+z.local+" pair entropy="+z.entropy+"; same-marginal product passive.");
 lines.push(`PASS ${counts} paired sample states; ${counts*3} frequency-ratio bound checks on fine grid (also on coarse grid); ${passive} fine states with passive marginal tolerance and positive joint work; max discrepancy ${maxErr.toExponential(9)}.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
