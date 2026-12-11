// CODEX-II-011: independent RK4 jump-population integration, tighter discrete Schmidt bounds.
function audit(A){
 const assert=(b,m)=>{if(!b)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.sqrt(dot(a,a));
 // Independent no-jump amplitude and classical post-jump populations.
 function integrate(c,N,sample=false){
  const {g,kp,ks,ki,T}=c,dt=T/N;
  const rhs=([a,b,S,I,P,L])=>[-kp*a/2-g*b,g*a-(ks+ki)*b/2,ks*b*b-ki*S,ki*b*b-ks*I,ki*S+ks*I,kp*a*a];
  let x=[1,0,0,0,0,0],mid=[];const add=(x,y,z)=>x.map((a,i)=>a+z*y[i]);let err=0;
  for(let i=0;i<N;i++){let k=rhs(x),l=rhs(add(x,k,dt/2)),m=rhs(add(x,l,dt/2)),n=rhs(add(x,m,dt));x=x.map((a,j)=>a+dt*(k[j]+2*l[j]+2*m[j]+n[j])/6);if(sample&&((i+1)%32===16))mid.push(x[1]);err=Math.max(err,Math.abs(x[0]**2+x[1]**2+x.slice(2).reduce((a,b)=>a+b,0)-1))}
  return {x,mid,err};
 }
 function grid(c,n){
  const dt=c.T/n,{mid}=integrate(c,n*32,true),{ks,ki}=c;
  let K=Array.from({length:n},(_,i)=>Float64Array.from({length:n},(_,j)=>dt*Math.sqrt(ks*ki)*mid[Math.min(i,j)]*Math.exp(-.5*(j>=i?ki*(j-i):ks*(i-j))*dt)));
  let P=K.reduce((s,row)=>s+dot(row,row),0);
  if(P<1e-20)return {P,purity:null};
  let G=Array.from({length:n},()=>new Float64Array(n)),purity=0;
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let x=0;for(let k=0;k<n;k++)x+=K[i][k]*K[j][k];x/=P;G[i][j]=G[j][i]=x;purity+=(i===j?1:2)*x*x}
  function mv(v){return G.map(row=>dot(row,v))}
  let v=Array.from({length:n},(_,i)=>Math.sin(i*.37)+.3*Math.cos(i*.11)+.11),z=norm(v);v=v.map(x=>x/z);
  for(let it=0;it<160;it++){let y=mv(v),l=norm(y);v=y.map(x=>x/l)}
  let y=mv(v),ray=dot(v,y),res=norm(y.map((x,i)=>x-ray*v[i]));
  // R = [ray r^T;r B]; ||B|| <= ||B||_F. Largest eigenvalue bounded by 2x2 majorant.
  let B=Math.sqrt(Math.max(0,purity-ray*ray-2*res*res)),upper=(ray+B+Math.hypot(ray-B,2*res))/2;
  assert(ray<=Math.sqrt(purity)+1e-12&&upper>=ray-1e-14&&upper<=Math.sqrt(purity)+1e-12,"spectral bounds");
  return {P,purity,ray,res,complement_bound:B,upper,pair_lower:P*ray,pair_upper:P*upper};
 }
 let maxima={archive_grid:0,reference:0,partition:0,refinement:0,energy:0},rows=[];
 for(let c of A.cases){
  let q=integrate(c,8192),q2=integrate(c,16384),[a,b,S,I,P,L]=q2.x,remain=a*a+b*b,zero=remain+L,emitted=2*P+S+I,residual=2*a*a+2*b*b+S+I+2*L;
  maxima.partition=Math.max(maxima.partition,q.err,q2.err,Math.abs(zero+S+I+P-1));maxima.energy=Math.max(maxima.energy,Math.abs(emitted+residual-2));maxima.refinement=Math.max(maxima.refinement,...q.x.map((x,i)=>Math.abs(x-q2.x[i])));
  let coarse=grid(c,160),fine=grid(c,320);
  for(let [x,y] of [[coarse,c.coarse],[fine,c.fine]]){maxima.archive_grid=Math.max(maxima.archive_grid,Math.abs(x.P-y.probability));if(x.purity!==null){maxima.archive_grid=Math.max(maxima.archive_grid,Math.abs(x.purity-y.purity),Math.abs(x.ray-y.schmidt_lower));assert(y.schmidt_lower<=x.upper+1e-9&&x.ray<=y.schmidt_upper+1e-9,"archive bounds")}}
  maxima.reference=Math.max(maxima.reference,Math.abs(P-c.fine.reference));assert(Math.abs(P-fine.P)<.0015&&Math.abs(coarse.P-fine.P)<.005,"grid acceptance");
  // no vacuum energy: initial pump = two gap units, null is g=0.
  assert(Math.min(S,I,P,L,remain)>=-1e-12&&emitted<=2+1e-12,"probability/energy");
  rows.push({case:c.case,continuum_pair:P,signal_only:S,idler_only:I,pump_loss:L,no_jump:remain,emitted_energy:emitted,residual_including_loss_energy:residual,coarse,fine});
 }
 assert(maxima.archive_grid<1e-8&&maxima.reference<1e-9&&maxima.partition<1e-9&&maxima.refinement<1e-9&&maxima.energy<1e-9,"verification "+JSON.stringify(maxima));
 return {status:"PASS_SCOPED",cases:rows.length,maxima,rows};
}
const fs=require('fs');console.log(JSON.stringify(audit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
