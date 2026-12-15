function run(){
 const I=[1,0,0,1],r=Math.log(2),V=2*r,lim=Math.sinh(V)**2;let checks=0,maxErr=0;
 const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
 const add=(a,b,h)=>a.map((v,i)=>v+h*b[i]);
 const rot=t=>[Math.cos(t),Math.sin(t),-Math.sin(t),Math.cos(t)];
 const jump=r=>[Math.exp(r),0,0,Math.exp(-r)];
 const N=m=>m.reduce((x,y)=>x+y*y,0)/4-.5;
 function eq(a,b,t=1e-10){let d=Math.abs(a-b);maxErr=Math.max(maxErr,d);if(d>t)throw Error("identity "+d);checks++}
 function ck(v){if(!v)throw Error("bound");checks++}
 function exact(g,t){let z=g*g-1,c,f;if(Math.abs(z)<1e-14){c=1;f=t}else if(z>0){let w=Math.sqrt(z);c=Math.cosh(w*t);f=Math.sinh(w*t)/w}else{let w=Math.sqrt(-z);c=Math.cos(w*t);f=Math.sin(w*t)/w}return [c+g*f,f,-f,c-g*f]}
 function rk(g,t,n){const A=[g,1,-1,-g],h=t/n;let x=I.slice();for(let i=0;i<n;i++){let k1=mul(A,x),k2=mul(A,add(x,k1,h/2)),k3=mul(A,add(x,k2,h/2)),k4=mul(A,add(x,k3,h));x=x.map((v,j)=>v+h*(k1[j]+2*k2[j]+2*k3[j]+k4[j])/6)}return x}
 function row(t,hold,n){let p=t?rk(r/t,t,n):jump(r),q=t?rk(-r/t,t,n):jump(-r),m=mul(q,mul(rot(hold),p)),m0=mul(t?exact(-r/t,t):q,mul(rot(hold),t?exact(r/t,t):p));let first=N(p),last=N(m),exactN=N(m0);eq(N(mul(rot(hold),p)),first);eq(m[0]*m[3]-m[1]*m[2],1,1e-9);eq(last,exactN,1e-9);ck(last>=-1e-9&&last<=lim+1e-9);eq(first+(last-first),last);return {ramp_kt:t,hold_kt:hold,first_drive_work_over_hbar_k:first,second_drive_work_over_hbar_k:last-first,occupation:last,exactOccupation:exactN}}
 let rows=[];for(let h of [0,Math.PI/4,Math.PI/2,Math.PI]){let a=row(0,h,1);eq(a.occupation,lim*Math.sin(h)**2);rows.push(a)}
 for(let t of [1,.1,.01,.001]){let a=row(t,Math.PI/2,1000),b=row(t,Math.PI/2,2000);eq(a.occupation,b.occupation,1e-9);rows.push(b)}
 eq(N(mul(jump(0),rot(1))),0);eq(rows[2].occupation,lim);ck(rows.at(-1).occupation>lim*.99999);
 return {checks,maxErr,r,total_log_variation:V,occupation_bound:lim,rows}
}
console.log(JSON.stringify(run(),null,2));
