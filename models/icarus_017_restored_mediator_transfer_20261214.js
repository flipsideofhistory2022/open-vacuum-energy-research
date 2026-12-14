function calc(){
 const pi=Math.PI,g=1,gamma=.01;let checks=0;function ck(b,msg){if(!b)throw Error("check "+checks+" "+msg);checks++}
 const family=[];for(let m=1;m<=40;m++)for(let l=0;l<m;l++)if((m+l)%2===1){let q=Math.sqrt(m*m-l*l),T=pi*q/Math.sqrt(2),D=2*Math.sqrt(2)*l/q;if(D>20)continue;let O=Math.sqrt(D*D+8),I=2*T/(O*O);ck(Math.abs(O*T/2-m*pi)<1e-10,"revival");ck(Math.abs(D*T/2-l*pi)<1e-10,"phase");family.push({m,l,T,D,I})}
 function evolve(f,k,step=.025){
 let {D,T}=f,n=Math.ceil(T*Math.max(1,D,k)/step),dt=T/n,y=[1/Math.sqrt(2),0,0,0,0,0];
 function deriv(y){let [a,b,c,d]=y;return [-gamma*a/2+Math.sqrt(2)*d,-gamma*b/2-Math.sqrt(2)*c,-(gamma+k)*c/2+D*d+Math.sqrt(2)*b,-(gamma+k)*d/2-D*c-Math.sqrt(2)*a,gamma*(a*a+b*b+c*c+d*d+.5*Math.exp(-gamma*y[5])),1]}
 function add(y,a,h){return y.map((x,i)=>x+h*a[i])}
 for(let i=0;i<n;i++){let a=deriv(y),b=deriv(add(y,a,dt/2)),c=deriv(add(y,b,dt/2)),d=deriv(add(y,c,dt));y=y.map((x,j)=>x+dt*(a[j]+2*b[j]+2*c[j]+d[j])/6)}
 let [a,b,c,d,Lg]=y,dark=Math.exp(-gamma*T/2)/Math.sqrt(2),Y=((a-dark)**2+b*b)/2,S=((a+dark)**2+b*b)/2,B=c*c+d*d,L=1-Y-S-B,Lk=L-Lg;ck(L>=-1e-8&&Lk>=-1e-8,"loss");ck(Y<=1/(1+k/T)+1e-7,"bound");return {...f,Y,source:S,bus:B,loss:L,uniform_loss:Lg,bus_loss:Lk,ideal_throughput:Y/T}
 }
 const tau=Math.atan(2/gamma),direct={T:tau,Y:Math.exp(-gamma*tau)*Math.sin(tau)**2};direct.ideal_throughput=direct.Y/tau;
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],scale=(a,s)=>a.map(x=>x*s),div=(a,b)=>scale(mul(a,[b[0],-b[1]]),1/(b[0]**2+b[1]**2)),exp=a=>scale([Math.cos(a[1]),Math.sin(a[1])],Math.exp(a[0])),sqrt=a=>{let r=Math.hypot(...a),x=Math.sqrt(Math.max(0,(r+a[0])/2));return [x,Math.sign(a[1]||1)*Math.sqrt(Math.max(0,(r-a[0])/2))]},norm=a=>a[0]**2+a[1]**2;
 function exact(f,k){let {T,D}=f,z=[-k/2,-D],q=sqrt(add(scale(mul(z,z),.25),[-2,0])),ev1=add(scale(z,.5),q),ev2=add(scale(z,.5),scale(q,-1)),e1=exp(scale(ev1,T)),e2=exp(scale(ev2,T)),a=div(add(mul(ev1,e2),scale(mul(ev2,e1),-1)),scale(q,2)),b=div(mul([0,-Math.sqrt(2)],add(e1,scale(e2,-1))),scale(q,2)),surv=Math.exp(-gamma*T),Y=surv*norm(add(a,[-1,0]))/4,S=surv*norm(add(a,[1,0]))/4,B=surv*norm(b)/2,L=1-Y-S-B;ck(L>=-1e-9&&Y<=1/(1+k/T)+1e-9,"exact bound");return {...f,Y,source:S,bus:B,loss:L,ideal_throughput:Y/T,first_order_loss:gamma*T+k*f.I}}
 const rows=[0,.01,.1,1,5].map(k=>{let all=family.map(f=>exact(f,k)),best=all.reduce((a,b)=>b.Y>a.Y?b:a),res=exact(family[0],k),rk=evolve(best,k,.03),fine=evolve(best,k,.015);ck(Math.abs(best.Y-fine.Y)<2e-7&&Math.abs(best.bus-fine.bus)<2e-7,"RK crosscheck");ck(Math.abs(rk.Y-fine.Y)<2e-7,"refine");return {k,best,resonant:res,integrated_loss_check:{uniform:fine.uniform_loss,bus:fine.bus_loss},direct}})
 const sample=[1,2,5,10,20,40].map(m=>{let l=m-1,q=Math.sqrt(m*m-l*l),T=pi*q/Math.sqrt(2),D=2*Math.sqrt(2)*l/q,I=T*(1-(l/m)**2)/4;return {m,l,T,D,I,TI:T*I}})
 return {model:"one excitation, equal constant source-bus and bus-target coupling; exact ideal revival family, uniform loss plus bus loss",gamma,coupling_cap:g,detuning_cap:20,family_count:family.length,sample,rows,direct,checks}
}
console.log(JSON.stringify(calc(),null,2));
