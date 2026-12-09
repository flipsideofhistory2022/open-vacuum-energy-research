// Node.js, dependency-free.
function run(){
const k=8.617333262145e-5,T=300,kt=k*T,amp=.12,ck=(x,m)=>{if(!x)throw Error(m)},f=(E,mu)=>1/(1+Math.exp((E-mu)/kt));
function calc(period,v,b=.99,dir=1,A=amp,N=2000){
const dt=period/N,dec=Math.exp(-dt),step=-Math.expm1(-dt),arr=Array.from({length:N},(_,i)=>{let th=dir*2*Math.PI*(i+.5)/N,E=-A*Math.cos(th),a=(1-b*Math.sin(th))/2,l=f(E,0),r=f(E,v);return {E,a,l,r,F:a*l+(1-a)*r}});
let p=0;for(let z of arr)p=dec*p+step*z.F;p/= -Math.expm1(-period);let p0=p,W=0,NL=0,NR=0,QL=0,QR=0,geometric=0,leakage=0;
for(let i=0;i<N;i++){let {E,a,l,r,F}=arr[i],dp=step*(F-p),leak=a*(1-a)*(l-r)*dt,jl=a*dp+leak,jr=(1-a)*dp-leak;p+=dp;NL+=jl;NR+=jr;QL+=E*jl;QR+=(E-v)*jr;W+=p*(arr[(i+1)%N].E-E);geometric+=a*dp;leakage+=leak}
let Q=-NR,load=v*Q,loss=W-load;ck(Math.abs(p-p0)<1e-10&&Math.abs(NL+NR)<1e-9,"cyclic charge");ck(Math.abs(W+QL+QR-load)<1e-9,"first law");ck(loss>=-1e-12,"entropy");ck(Math.abs(Q-geometric-leakage)<1e-9&&Math.abs(geometric)<=b+1e-10,"pumping/leak identity and bound");return {Q,W,load,loss,P:load/period,geometric,leakage}
}
let lines=["Theo 027: single-level weak sequential tunnelling; total rate 1/s, T=300 K, amplitude 0.12 eV, barrier modulation 0.99. Not a coherent topological pump.","period_s bias_V forward_e_per_cycle reverse_e_per_cycle gate_eV_per_cycle load_eV_per_cycle diss_eV_per_cycle output_eV_per_s"],n=0,maxerr=0,positive=0;
for(let period of [.1,1,3,10,30,100,300,1000])for(let v of [0,.001,.005,.01,.02,.04]){
let N=Math.max(2000,Math.ceil(period*40)),a=calc(period,v,.99,1,amp,N),r=calc(period,v,.99,-1,amp,N),b=calc(period,v,.99,1,amp,2*N),c=calc(period,v,.99,-1,amp,2*N);let err=Math.max(Math.abs(a.Q-b.Q),Math.abs(a.W-b.W),Math.abs(r.Q-c.Q));maxerr=Math.max(maxerr,err);ck(err<.002,`resolution ${period},${v},${err}`);n+=2;positive+=b.P>0;lines.push([period,v,b.Q,c.Q,b.W,b.load,b.loss,b.P].map(x=>x.toExponential(9)).join(" "))
}
let geo=0,N=20000;for(let i=0;i<N;i++){let th=2*Math.PI*(i+.5)/N,E=-amp*Math.cos(th),F=f(E,0),a=(1-.99*Math.sin(th))/2;geo+=a*(-F*(1-F)*amp*Math.sin(th)/kt)*2*Math.PI/N}
let slow=calc(1000,0,.99,1,amp,80000);ck(Math.abs(slow.Q-geo)<.001,"geometric limit");
for(let t of [.1,1,10,100]){for(let dir of [-1,1]){ck(Math.abs(calc(t,0,0,dir).Q)<1e-12,"fixed coupling ratio");ck(Math.abs(calc(t,0,.99,dir,0).Q)<1e-12,"barriers only");let s=calc(t,0,.99,dir);ck(s.W>=0,"zero bias work");}let a=calc(t,0),b=calc(t,0,.99,-1);ck(Math.abs(a.Q+b.Q)<1e-10,"direction reversal");}
let best=null;for(let t of [1,2,3,5,7,10,15,20,30,50,100])for(let i=0;i<=80;i++){let v=i*.0005,a=calc(t,v,.99,1,amp,Math.max(2000,Math.ceil(t*40)));if(!best||a.P>best.P)best={...a,t,v}}
let ref=calc(best.t,best.v,.99,1,amp,16000);ck(Math.abs(ref.P-best.P)<1e-6,"best refinement");
lines.push("adiabatic geometric charge "+geo.toFixed(9)+" e/cycle");
lines.push("best sampled "+JSON.stringify(best));lines.push("refined best "+JSON.stringify(ref));
lines.push("bias_V reverse_leak_rate_e_per_s necessary_period_ceiling_s");
for(let v of [.001,.005,.01,.02,.04]){let a=calc(1000,v,.99,1,amp,80000),ell=-a.leakage/1000,ceiling=.99/ell;ck(ell>0&&a.Q<=.99-1000*ell+1e-9,"ceiling");lines.push([v,ell,ceiling].map(x=>x.toExponential(9)).join(" "))}
lines.push(`PASS ${n} paired directional resolution cases, 16 no-pump controls, 4 reversal checks, 891 optimization cases; ${positive} positive forward output cases; max coarse/fine abs diff ${maxerr.toExponential(9)}`);
return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
