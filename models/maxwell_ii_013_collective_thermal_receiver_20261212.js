function experiment(){
 let checks=0; const check=x=>{checks++;if(!x)throw Error("check failed")};
 const w=[0,1,1,2],kl=(p,t)=>p.reduce((s,v,i)=>s+(v>0?v*Math.log(v/t[i]):0),0);
 function calc(q,l){
 const b=q/(1+q),x=-Math.log(q),t=[(1-b)**2,b*(1-b),b*(1-b),b*b],p0=1-q,p1=q*p0;
 const shells=[{k:1,s:[l*p0*t[1],l*p0*t[2]],old:[1,2]},{k:2,s:[l*p0*t[3],l*p1*t[0]],old:[3,0]}];
 let base=t.slice();for(const h of shells)h.s.forEach((v,i)=>base[h.old[i]]-=v);
 function slots(k){return w.flatMap((j,i)=>Array.from({length:Math.max(0,k-j+1)},()=>i))}
 const A=slots(1),B=slots(2);let joint={F:-Infinity},local={F:-Infinity},count=0;
 for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)if(i!==j)for(let u=0;u<B.length;u++)for(let v=0;v<B.length;v++)if(u!==v){
 const p=base.slice(),a=[A[i],A[j]],c=[B[u],B[v]];
 for(let n=0;n<2;n++){p[a[n]]+=shells[0].s[n];p[c[n]]+=shells[1].s[n]}
 const r=p[1]+p[3],s=p[2]+p[3],F=kl(p,t)/x,L=(kl([1-r,r],[1-b,b])+kl([1-s,s],[1-b,b]))/x;
 check(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-12&&Math.min(...p)>-1e-12);
 check(F>=L-1e-12);count++;
 if(F>joint.F)joint={F,local:L,distribution:p,assignment:[a,c]};
 if(L>local.F)local={F:L,joint:F,distribution:p,assignment:[a,c]};
 }
 check(joint.F>=local.F-1e-12);if(l===0)check(Math.abs(joint.F)<1e-12);
 return {q,lambda:l,count,joint,local,collective_advantage_E:joint.F-local.F};
 }
 const cases=[calc(.5,1),calc(.5,0),calc(.5,.1)];return {checks,cases,scope:"two thermal qubits, shells k=1,2 only; same source, collective vs marginal extraction after same class of preparation"};
}
console.log(JSON.stringify(experiment(),null,2));
