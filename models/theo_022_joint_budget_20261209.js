// Node.js; dependency free.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)},P=1.4,R=1,eps=1,Ru=1.01,V=Math.sqrt(P*1000*R),lower=(v,e,r)=>Math.max(0,Math.abs(v)-e)**2/(1000*r),pL=lower(V,eps,Ru),pU=(V+eps)**2/(1000*.99),finite=6,ind=1,joint=.75,work=(p,h)=>3.6*p*h;
 let lines=["SYNTHETIC targets only; uV, kohm, pW, nJ, hours.",`Vnom=${V.toFixed(9)} P_lower=${pL.toFixed(9)} P_upper=${pU.toFixed(9)}`, "duration_h output_lower separate_upper joint_upper joint_residual"];
 for(const h of [1,2,3,4,8,24])lines.push([h,work(pL,h),finite+work(ind,h),finite+work(joint,h),work(pL-joint,h)-finite].map(x=>x.toFixed(9)).join(" "));
 lines.push(`crossing_h separate=${(finite/(3.6*(pL-ind))).toFixed(9)} joint=${(finite/(3.6*(pL-joint))).toFixed(9)}`);
 let count=0;for(let v of [-50,-10,-1,0,1,10,50])for(let err of [0,.1,1,5])for(let r of [.1,1,10])for(let i=0;i<=20;i++)for(let j=0;j<=10;j++){let x=v+err*(i/10-1),rr=r*(.99+.02*j/10);ck(x*x/(1000*rr)>=lower(v,err,r*1.01)-1e-12,"voltage bound");count++}
 let feasible=0,best=0;for(let a=0;a<=40;a++)for(let b=0;b<=40;b++)for(let c=0;c<=15;c++)for(let d=0;d<=5;d++){if(a+b>55)continue;let sum=(a+b+c+d)/100;ck(sum<=joint+1e-12,"joint cap");best=Math.max(best,sum);feasible++}ck(Math.abs(best-joint)<1e-12,"tight");
 // Common additive offset b, independent bounded block residuals e_i. Convex exact 1D minimization.
 function calc(y,e,w,B){const soft=(x,a)=>Math.sign(x)*Math.max(0,Math.abs(x)-a),obj=b=>y.reduce((s,x,i)=>s+w[i]*soft(x-b,e[i])**2,0),grad=b=>-2*y.reduce((s,x,i)=>s+w[i]*soft(x-b,e[i]),0);
 let lo=-B,hi=B;if(grad(lo)>=0)hi=lo;else if(grad(hi)<=0)lo=hi;else for(let i=0;i<70;i++){let m=(lo+hi)/2;if(grad(m)>0)hi=m;else lo=m}let b=(lo+hi)/2;
 // Construct a conservative dual lower certificate by tangent at candidate, minimizing tangent over b in [-B,B].
 let g=grad(b),cert=Math.max(0,obj(b)+g*((g>=0?-B:B)-b));
 let separate=y.reduce((s,x,i)=>s+w[i]*soft(x,e[i]+B)**2,0);
 ck(cert<=obj(b)+1e-12&&cert>=separate-1e-10,"certificate");
 return {b,cert,separate,obj};
 }
 let tests=0;for(let a of [-3,0,2,5])for(let b of [-4,0,3])for(let B of [0,.5,2,10]){let y=[a,b,1],e=[.1,.3,.2],w=[1,2,.5],z=calc(y,e,w,B);for(let k=0;k<=100;k++){let off=-B+2*B*k/100;ck(z.cert<=z.obj(off)+1e-10,"common offset bound");tests++}}
 const z=calc([V,-V],[.5,.5],[.5/(1000*Ru),.5/(1000*Ru)],2);
 lines.push(`Balanced signed blocks: common offset bound=${z.cert.toFixed(9)} pW; independent offset bound=${z.separate.toFixed(9)} pW; minimizing offset=${z.b.toFixed(9)} uV`);
 const one=calc([V,V],[.5,.5],[.5/(1000*Ru),.5/(1000*Ru)],2);ck(Math.abs(one.cert-one.separate)<1e-12,"same sign control");
 lines.push(`Same-sign repeated blocks: common=${one.cert.toFixed(9)} independent=${one.separate.toFixed(9)} pW`);
 // Same-sign voltage sources at shared resistance; cross term means independent matched outputs do not add.
 ck((1+1)**2/4===2*(1/4+1/4),"emf");
 function budget(c,shared){if(c.some(x=>!Number.isFinite(x)||x<0)||!Number.isFinite(shared)||shared<0)return Infinity;return Math.min(c[0]+c[1],shared)+c[2]+c[3]}
 ck(budget([.4,Infinity,.15,.05],.55)===Infinity,"fail closed");ck(lower(0,eps,Ru)===0,"null");
 lines.push(`PASS ${count} interval checks, ${feasible} joint allocations, ${tests} shared-offset controls, same-sign and missing-input controls.`);
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
