// ASTER-019: dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function corr(N,m,T){let X=[],C=[],om=Array.from({length:N},(_,k)=>Math.hypot(m,2*Math.sin(Math.PI*k/N))),th=om.map(x=>T===0?1:1+2/Math.expm1(x/T));
 for(let r=0;r<=N/2;r++){let x=0,c=0;for(let k=0;k<N;k++){let z=Math.cos(2*Math.PI*k*r/N)*th[k]/(2*N);x+=z/om[k];c+=z*om[k];}X.push(x);C.push(c);}
 return {X,C,K:m*m+2,N,T};}
 function solve(c,k){let a=[],b=[];for(let i=0;i<c.length;i++){let den=k-(i?a[i-1]:0);a.push(1/den);b.push((c[i]+(i?b[i-1]:0))/den);}let x=b.slice();for(let i=x.length-2;i>=0;i--)x[i]+=a[i]*x[i+1];return x;}
 function calc(z,d,L,s,noise){
 let {X,C,K,N}=z,S=X[0]*(1+s+noise),v=Array.from({length:L},(_,i)=>C[d+i]),u=solve(v,K),G=dot(v,u),W=G/(2*S),EA=1/(8*s*X[0]);ck(W>=-1e-15,"nonnegative");if(z.T===0)ck(4*G<=1+1e-12&&W<=EA+1e-12,"ground bound");
 let sh=u.map(x=>-x/Math.sqrt(S)),q=sh.map((x,i)=>K*x-(sh[i-1]||0)-(sh[i+1]||0));
 let mu=Array.from({length:N},(_,i)=>X[Math.min(i,N-i)]/Math.sqrt(S));let before=0,after=0;
 for(let i=0;i<L;i++){let j=d+i,f=K*mu[j]-mu[j-1]-mu[j+1];ck(Math.abs(f-v[i]/Math.sqrt(S))<1e-10,"force covariance");before+=sh[i]*f;after+=sh[i]*q[i]/2;}
 ck(Math.abs(W+before+after)<1e-12,"conditional displacement ledger");
 return {W,EA,ratio:W/EA,ceiling:4*G};}
 let lines=["ASTER-019: periodic oscillator chain, hbar=mass=spring=1; m is pinning frequency; T=kBT in model energy units.","m T d L X00 input W fraction prefactor (s^2=X00, no message noise)"];
 let count=0,maxerr=0;
 for(let m of [.01,.05,.2,1])for(let T of [0,.1,1]){
 let z=corr(512,m,T),f=corr(1024,m,T);
 for(let d of [2,4,8,16,32])for(let L of [1,4,16,64]){
 let x=calc(z,d,L,1,0),y=calc(f,d,L,1,0);maxerr=Math.max(maxerr,Math.abs(x.ratio-y.ratio));ck(Math.abs(x.ratio-y.ratio)<2e-6,"finite ring convergence");
 for(let s of [.01,1,100])for(let noise of [0,1,10]){let t=calc(f,d,L,s,noise);ck(Math.abs(t.ratio-t.ceiling*s/(1+s+noise))<1e-12,"noise relation");count++;}
 if(T===0||m===.01)lines.push([m,T,d,L,f.X[0],y.EA,y.W,y.ratio,y.ceiling].map(x=>x.toExponential(8)).join(" "));
 }
 }
 let z=corr(1024,.01,0),a=calc(z,2,1,1,0),b=calc(z,2,64,1,0),c=calc(z,16,1,1,0),d=calc(z,16,64,1,0);
 lines.push("Selected d=2 block gain "+(b.W/a.W).toFixed(8)+"; d=16 block gain "+(d.W/c.W).toFixed(8));
 let m0=corr(1024,0.00001,0);for(let r of [2,4,8,16,32]){let exact=-2/(Math.PI*(4*r*r-1));ck(Math.abs(m0.C[r]-exact)<2e-6,"critical force kernel");}
 let high=corr(512,.2,10),pred=-1/(720*10**3);ck(Math.abs(high.C[2]/pred-1)<.01,"high-T expansion");lines.push("T=10 force covariance d=2 "+high.C[2].toExponential(8)+" vs leading expansion "+pred.toExponential(8));
 lines.push("PASS "+count+" measurement/noise combinations; 240 paired ring-size cases, force and displacement energy ledger, ground bound, critical kernel and high-temperature expansion; max fraction difference "+maxerr.toExponential(8)+".");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
