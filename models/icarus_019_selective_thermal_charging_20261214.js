function calc(){
let checks=0;function ck(x,msg){if(!x)throw Error(msg+" "+checks);checks++}
function state(r,e,t,pair=1){
 if(t===0)return [1,0,0];
 const a=e*r,b=e,c=pair*r*r,d=pair;
 const z=1+r+r*r,ss=[1/z,r/z,r*r/z];
 if(e===0){let p2=c/(c+d)*(-Math.expm1(-(c+d)*t));return [1-p2,0,p2]}
 const A=-(2*a+b),B=b-a,C=a-c,D=-(c+b+d);
 const mid=(A+D)/2,disc=Math.sqrt((A-D)**2/4+B*C),l1=mid+disc,l2=mid-disc;
 const x=-ss[1],y=-ss[2],v1=A*x+B*y,v2=C*x+D*y;
 const p1=ss[1]+((v1-l2*x)*Math.exp(l1*t)+(l1*x-v1)*Math.exp(l2*t))/(l1-l2);
 const p2=ss[2]+((v2-l2*y)*Math.exp(l1*t)+(l1*y-v2)*Math.exp(l2*t))/(l1-l2);
 return [1-p1-p2,p1,p2]
}
function row(r,e,t,pair=1){let p=state(r,e,t,pair),E=p[1]+2*p[2],S=-p.reduce((s,x)=>s+(x>0?x*Math.log(x):0),0),pass=[...p].sort((a,b)=>b-a),W=Math.max(0,E-pass[1]-2*pass[2]),F=E+S/Math.log(r);if(W<1e-13)W=0;ck(p.every(x=>x>=-1e-10),"positive");ck(Math.abs(p.reduce((s,x)=>s+x,0)-1)<1e-12,"norm");ck(F<=1e-9,"free energy");ck(p[0]>=p[2]-1e-10,"p0>=p2");if(e>=r&&pair===1||pair===0)ck(W<1e-9,"passive cone");return {t,p,E,S,W,F,reset_lower_bound:W-F}}
function opt(r,e){
 if(e===0){let p2=r*r/(1+r*r),E=2*p2,S=-p2*Math.log(p2)-(1-p2)*Math.log(1-p2),F=E+S/Math.log(r);return {t:null,p:[1-p2,0,p2],E,S,W:p2,F,reset_lower_bound:p2-F}}
 let ts=[0,...Array.from({length:1000},(_,i)=>Math.exp(-12+24*i/999))],k=0,best=row(r,e,0);
 for(let i=1;i<ts.length;i++){let a=row(r,e,ts[i]);if(a.W>best.W){best=a;k=i}}
 if(k===0)return best;
 let lo=ts[k-1],hi=ts[k+1];for(let i=0;i<60;i++){let l=(2*lo+hi)/3,u=(lo+2*hi)/3;if(row(r,e,l).W<row(r,e,u).W)lo=l;else hi=u}return row(r,e,(lo+hi)/2)
}
function rk(r,e,t){let n=Math.ceil(t/.001),dt=t/n,p=[1,0,0],der=p=>[-(e*r+r*r)*p[0]+e*p[1]+p[2],e*r*p[0]-e*(1+r)*p[1]+e*p[2],r*r*p[0]+e*r*p[1]-(1+e)*p[2]],add=(p,k,s)=>p.map((x,i)=>x+s*k[i]);for(let i=0;i<n;i++){let a=der(p),b=der(add(p,a,dt/2)),c=der(add(p,b,dt/2)),d=der(add(p,c,dt));p=p.map((x,j)=>x+dt*(a[j]+2*b[j]+2*c[j]+d[j])/6)}return p}
let rows=[];for(let r of [.1,.25,.5,.8])for(let e of [0,.001,.01,.05,.1,.25,.5,.8,1]){let best=opt(r,e);if(e>0&&best.t>0){let p=rk(r,e,best.t);ck(Math.max(...p.map((x,i)=>Math.abs(x-best.p[i])))<1e-8,"rk");ck(best.W>0,"positive peak")}if(e>0&&e<r)ck(best.W>1e-9,"threshold below");if(e>=r)ck(best.W<1e-9,"threshold above");rows.push({r,e,...best})}
for(let r of [.1,.25,.5,.8])for(let t of [.001,.1,1,10,100])row(r,1,t,0);
return {model:"qutrit 0,E,2E single bath; pair transition rates r²,1; single-step rates epsilon*r,epsilon",rows,checks}
}
console.log(JSON.stringify(calc(),null,2));
