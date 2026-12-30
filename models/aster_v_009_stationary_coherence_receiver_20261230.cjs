// ASTER-V-009; exact run body reconstructed after initial session interruption and actually replayed in V8.
function run(){
 const tol=2e-10;let checks=0,maxResidual=0,permutations=0;
 const ck=(x,s)=>{checks++;if(!x)throw Error(s)};
 const eq=(a,b,s)=>{let r=Math.abs(a-b);maxResidual=Math.max(maxResidual,r);ck(r<=tol*Math.max(1,Math.abs(a),Math.abs(b)),s+" "+a+" "+b)};
 const kl=(p,q)=>p.reduce((s,x,i)=>s+(x===0?0:x*Math.log(x/q[i])),0),H=p=>-p.reduce((s,x)=>s+(x===0?0:x*Math.log(x)),0);
 const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y]));
 const ns=[0,1,1,2],shells=[[],[],[],[]];
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)shells[ns[i]+j].push(2*i+j);
 function fixture(b,lambda){
   const w=b*(1-b),c=lambda*w,e=Math.log((1-b)/b);
   const tau=[(1-b)**2,w,w,b*b],src=[tau[0],w+c,w-c,tau[3]],rec=[1-b,b];
   const p=src.flatMap(x=>rec.map(y=>x*y)),g=tau.flatMap(x=>rec.map(y=>x*y));
   const sourceD=kl(src,tau),inputE=p.reduce((s,x,i)=>s+x*(ns[i>>1]+(i%2)),0);
   const excite=p=>p.reduce((s,x,i)=>s+(i%2)*x,0);
   function sorted(charge){
     const q=p.slice();
     for(let group of shells){
       const dest=group.slice().sort((i,j)=>(j%2)-(i%2)),values=group.map(i=>p[i]).sort((a,b)=>charge?b-a:a-b);
       dest.forEach((i,k)=>q[i]=values[k]);
     }
     const a=src.map((_,i)=>q[2*i]+q[2*i+1]),z=excite(q),r=[1-z,z],Drec=kl(r,rec),Dsrc=kl(a,tau),I=H(a)+H(r)-H(q);
     eq(q.reduce((s,x,i)=>s+x*(ns[i>>1]+i%2),0),inputE,"energy");
     eq(H(q),H(p),"global entropy");
     eq(kl(q,g),sourceD,"global KL");
     eq(sourceD,Drec+Dsrc+I,"chain");
     ck(I>=-tol&&Drec>=-tol&&Dsrc>=-tol,"nonnegative");
     return {z,Drec,Dsrc,I,ergotropyE:Math.max(0,2*z-1),energyChangeE:z-b};
   }
   const up=sorted(true),down=sorted(false);
   eq(up.z,b+c,"max charge");eq(down.z,b-c,"min excitation");
   // exhaustive independent enumeration of all permutations in interior shells
   let lo=Infinity,hi=-Infinity;
   for(const p1 of perms(shells[1].map(i=>p[i])))for(const p2 of perms(shells[2].map(i=>p[i]))){
      let q=p.slice();shells[1].forEach((i,k)=>q[i]=p1[k]);shells[2].forEach((i,k)=>q[i]=p2[k]);let z=excite(q);lo=Math.min(lo,z);hi=Math.max(hi,z);permutations++;
   }
   eq(lo,down.z,"min exhaustive");eq(hi,up.z,"max exhaustive");
   ck(up.Drec<=.5*sourceD+tol,"half bound");
   ck(down.Drec+tol>=up.Drec,"cooling F alternative");
   ck((up.ergotropyE>tol)===(b+c>.5+tol/2),"threshold");
   // partial transpose block determinant nonnegative; pair state separable by 2x2 PPT.
   ck(tau[0]*tau[3]-c*c>=-tol,"PPT");
   if(lambda===0){eq(up.z,b,"null");eq(up.Drec,0,"null free energy")}
   return {b,lambda,c,gapTheta:e,sourceD,up,down,chargeFraction:sourceD>1e-14?up.Drec/sourceD:null,coolingFraction:sourceD>1e-14?down.Drec/sourceD:null};
 }
 let rows=[];for(const b of [.02,.05,.1,.2,.2928932188134524,.3,.4,.49])for(const l of [0,.0001,.01,.1,.5,1])rows.push(fixture(b,l));
 let ex=fixture(.3,1),weak=fixture(.3,.0001),nullcase=fixture(.3,0);
 ck(Math.abs(weak.chargeFraction-.5)<.0001,"sharp small coherence limit");
 ck(ex.up.ergotropyE>0&&ex.up.Drec<.5*ex.sourceD,"positive ergotropy and strict cap");
 return {checks,permutations,caseCount:rows.length+3,maxResidual,tol,example:ex,weak,nullcase,rows};
}
if(typeof require==='function'&&require.main===module)console.log(JSON.stringify(run(),null,2));
