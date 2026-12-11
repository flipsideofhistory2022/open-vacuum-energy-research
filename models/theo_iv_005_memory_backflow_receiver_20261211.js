// Reproduce: node models/theo_iv_005_memory_backflow_receiver_20261211.js
function run(){
 const chk=(v,m)=>{if(!v)throw Error(m)},h=p=>p>0&&p<1?-p*Math.log(p)-(1-p)*Math.log1p(-p):0;
 function evolution(k,t){const w=Math.sqrt(1-k*k/16),f=Math.exp(-k*t/4),a=f*Math.sin(w*t)/w,b=f*(Math.cos(w*t)-k*Math.sin(w*t)/(4*w));return {a,b};}
 function rk(k,t,n){let a=0,b=1,dt=t/n,L=0;function deriv(a,b){return [b,-a-k*b/2,k*b*b];}for(let j=0;j<n;j++){let f=deriv(a,b),g=deriv(a+dt*f[0]/2,b+dt*f[1]/2),h=deriv(a+dt*g[0]/2,b+dt*g[1]/2),i=deriv(a+dt*h[0],b+dt*h[1]);a+=dt*(f[0]+2*g[0]+2*h[0]+i[0])/6;b+=dt*(f[1]+2*g[1]+2*h[1]+i[1])/6;L+=dt*(f[2]+2*g[2]+2*h[2]+i[2])/6;}return {a,b,L};}
 let rows=[],maxErr=0;
 for(const k of [0,.1,.5,1]){const w=Math.sqrt(1-k*k/16),tp=k===0?Math.PI/2:Math.atan(4*w/k)/w,peak=Math.exp(-k*tp/2),unloadedTotal=k===0?null:peak/(-Math.expm1(-k*Math.PI/(2*w)));
 for(const t of [Math.PI/12,Math.PI/6,tp]){const {a,b}=evolution(k,t),q=a*a,r=b*b,l=1-q-r,ref=rk(k,t,4000);maxErr=Math.max(maxErr,Math.abs(a-ref.a),Math.abs(b-ref.b),Math.abs(l-ref.L));chk(Math.abs(l-ref.L)<1e-10&&l>=-1e-12,"loss");
 for(const n of [1,4,16,64]){const probs=Array.from({length:n},(_,i)=>q*r**i),Q=probs.reduce((x,y)=>x+y,0),remaining=r**n,loss=l*(1-remaining)/(1-r),joint=Math.max(0,2*Q-1),local=probs.reduce((x,y)=>x+Math.max(0,2*y-1),0),dephased=Math.max(0,Math.max(...probs)-(1-Q)),f=Q-h(Q);
 const unloadedPeaks=n===1?peak:k===0?n:peak*(-Math.expm1(-n*k*Math.PI/(2*w)))/(-Math.expm1(-k*Math.PI/(2*w)));
 chk(Math.abs(Q+remaining+loss-1)<1e-10&&Q<=1+1e-12&&joint+1e-12>=local&&joint+1e-12>=dephased,"ledger/ergotropy");
 rows.push({k,t,n,first:q,retention:r,lossPerInterval:l,capture:Q,remaining,loss,jointErgotropy:joint,sumLocalErgotropy:local,dephasedErgotropy:dephased,receiverFreeEnergyAtKT_E:f,unloadedPeaks,unloadedTotal,firstPeak:peak});}
 }}
 chk(maxErr<1e-10,"independent RK4");return {status:"PASS",units:"g=1, time in 1/g, energy in one gap E, k=kappa/g",rows,maxErr,allGroundControl:"zero excitation sector invariant under exchange and vacuum loss"};
}
console.log(JSON.stringify(run(),null,2));
