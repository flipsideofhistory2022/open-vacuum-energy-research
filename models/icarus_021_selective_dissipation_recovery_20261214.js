function calc(){
 let checks=0;const ck=(c,m)=>{if(!c)throw Error(m+" "+checks);checks++};
 function exact(mu,delta,k,gamma=1,g0=.1){
  let d=g0+gamma*(1-mu),b=g0+gamma*(1+mu),a=d+k,
  q=delta*delta/(b*(a+b)+delta*delta),ID=1/(a+b*q),IB=q*ID,Y=k*ID,
  ref=k/(g0+gamma+k),threshold=Math.sqrt(gamma*mu*b*(a+b)/(g0+gamma));
  ck(Math.abs(Y+d*ID+b*IB-1)<1e-12,"balance");
  ck(Y>=0&&Y<=1+1e-12,"yield");
  if(Math.abs(delta-threshold)>1e-9)ck((Y>ref)===(delta<threshold),"gate");
  return {mu,delta,k,gamma,g0,d,b,a,Y,reference:ref,threshold,dark_loss:d*ID,bright_loss:b*IB,integrated_dark:ID,integrated_bright:IB,receiver_ergotropy:Math.max(0,2*Y-1),reference_ergotropy:Math.max(0,2*ref-1)};
 }
 function integrate(x,T,dt){
  let {a,b,d,k,delta}=x,h=delta/2,n=Math.ceil(T/dt),step=T/n;
  let y=[1,0,0,0,0,0];const f=([D,B,z])=>[-a*D+2*h*z,-b*B-2*h*z,-(a+b)*z/2+h*(B-D),k*D,d*D,b*B];
  const add=(y,v,t)=>y.map((p,i)=>p+t*v[i]);
  for(let i=0;i<n;i++){let p=f(y),q=f(add(y,p,step/2)),u=f(add(y,q,step/2)),v=f(add(y,u,step));y=y.map((z,i)=>z+step*(p[i]+2*q[i]+2*u[i]+v[i])/6)}
  ck(Math.abs(y[0]+y[1]+y[3]+y[4]+y[5]-1)<1e-10,"RK ledger");
  ck(y[0]>=-1e-10&&y[1]>=-1e-10&&y[0]*y[1]>=y[2]*y[2]-1e-8,"positive covariance");
  return {T,pD:y[0],pB:y[1],receiver:y[3],dark_loss:y[4],bright_loss:y[5],reference:x.reference*(-Math.expm1(-(x.g0+x.gamma+x.k)*T))};
 }
 let rows=[];for(let mu of [0,.25,.5,.9,1])for(let delta of [0,.5,1,2,3,5])for(let k of [.1,.5,1,2])rows.push(exact(mu,delta,k));
 const tests=[];for(let mu of [.25,.9,1])for(let delta of [0,1,3]){let x=exact(mu,delta,.5),co=integrate(x,100,.02),fine=integrate(x,100,.01);ck(Math.abs(fine.receiver-x.Y)<1e-8,"integral crosscheck");ck(Math.abs(co.receiver-fine.receiver)<1e-7,"refinement");tests.push({mu,delta,analytic:x.Y,numerical:fine.receiver,coarse:co.receiver,error:fine.receiver-x.Y})}
 let sample=[0,.5,1,2,3,5].map(delta=>{let x=exact(.9,delta,.5);return {...x,finite:[1,3,10].map(T=>integrate(x,T,.01))}});
 for(let mu of [0,.25,.9,1])for(let delta of [0,1,3,10]){let last=0;for(let i=1;i<=100;i++){let y=exact(mu,delta,i/50).Y;ck(y>=last-1e-12,"monotonic load");last=y}}
 const x=sample[0],work_threshold=Math.sqrt((x.k-x.d)*x.b*(x.a+x.b)/(x.b-x.k+x.d));
 const at=exact(x.mu,work_threshold,x.k);ck(Math.abs(at.Y-.5)<1e-12,"work threshold");
 return {model:"one excitation, correlated vacuum loss, dark-aligned collection, static frequency mismatch",sample,rows,tests,work_threshold,checks};
}
console.log(JSON.stringify(calc(),null,2));
