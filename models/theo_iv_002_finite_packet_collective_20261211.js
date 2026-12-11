// Reproduce: node models/theo_iv_002_finite_packet_collective_20261211.js
function run(){
 const H=p=>p<=0||p>=1?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
 const check=(ok,m)=>{if(!ok)throw Error(m)};
 const mean=a=>a.reduce((s,v,k)=>s+v*k,0), P=x=>1/(1+Math.exp(x));
 function stroke(a,p,angle){const N=a.length-1,b=a.slice();for(let k=0;k<N;k++){const r=Math.sin(angle*Math.sqrt((N-k)*(k+1)/N))**2,flow=r*(p*a[k]-(1-p)*a[k+1]);b[k]-=flow;b[k+1]+=flow;}return b;}
 function calc(N,xh,xc,angle){
  const ph=P(xh),pc=P(xc),d=ph-pc,r=Math.sin(angle)**2,one=d*r/(2-r);
  let a=Array(N+1).fill(0);a[0]=1;let b,c,err=1,i=0;for(;i<100000&&err>1e-13;i++){b=stroke(a,ph,angle);c=stroke(b,pc,angle);err=Math.max(...a.map((v,k)=>Math.abs(v-c[k])));a=c;}
  check(err<=1e-13,"steady convergence");b=stroke(a,ph,angle);c=stroke(b,pc,angle);
  const q=mean(b)-mean(a),qc=mean(b)-mean(c),entropy=H(ph-q)+H(pc+q)-H(ph)-H(pc),sigma=(xc-xh)*q;
  check(Math.abs(q-qc)<1e-10&&Math.abs(a.reduce((s,v)=>s+v,0)-1)<1e-10&&a.every(v=>v>=-1e-12),"cycle");
  check(q>=Math.min(0,d)-1e-10&&q<=Math.max(0,d)+1e-10&&entropy>=-1e-10&&sigma>=-1e-10,"entropy bound");
  if(N===1)check(Math.abs(q-one)<1e-10,"one qubit formula");
  return {N,xh,xc,angle,ph,pc,q,packetBound:d,optimizedSingleAtSameTime:one,entropy,sigma,iterations:i,residual:err,workForGapDifference1:q,ratioToSingle:d>0?q/one:null};
 }
 let rows=[];for(const [xh,xc] of [[1,2],[.2,.4],[1,1],[2,1]])for(const angle of [Math.PI/8,Math.PI/2])for(const N of [1,2,4,8])rows.push(calc(N,xh,xc,angle));
 return {status:"PASS",units:"excitation counts; kB entropy units; W=gap difference times q",rows};
}
console.log(JSON.stringify(run(),null,2));
