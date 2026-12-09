// ASTER-028 dependency-free Node.js
function main(){
const ck=(v,m)=>{if(!v)throw Error(m)},k=8.617333262145e-5,h=4.135667696e-15,scale=1.602176634e-7/h,Th=350,Tc=300,c=1-Tc/Th,n=(E,T,v=0)=>1/Math.expm1((E-v)/(k*T));
function merit(x,y,r,i){ck(x*y>i*i,"positive loss");return Math.hypot(r,i)/Math.sqrt(x*y-i*i);}
function maxF(M,rho){let lo=0,hi=1;for(let j=0;j<60;j++){let f=(lo+hi)/2,y=Math.min(Math.sqrt(rho*f),1/(2*M));if(M*(1-f-y*y)-Math.sqrt(f)+y>=0)lo=f;else hi=f;}return hi;}
let lines=["ASTER-028: intrinsic Hall optical merit and refrigerator ledger. No measured thermal power.","Co2MnGa illustrative graphical envelope (not confidence interval): |Hall|<=700, Re longitudinal>=7000 S/cm, in-plane isotropic loss."];
let M=merit(7000,7000,0,700),nom=merit(7500,7500,600,0);
lines.push("nominal real-Hall merit "+nom.toFixed(9)+"; phase-independent envelope "+M.toFixed(9)+"; F upper at R/F<=1/9 "+maxF(M,1/9).toFixed(9));
let tests=0;for(let x of [7000,7500,8000,8500])for(let H of [0,100,590,600,700])for(let j=0;j<360;j++){let p=j*Math.PI/180;ck(merit(x,x,H*Math.cos(p),H*Math.sin(p))<=M+1e-14,"phase envelope");tests++;}
function ledger(E,a,b,F,R,L,Tm){let H=n(E,Th),A=n(E,Tc,a),D=n(E,Tc,b),C=n(E,Tm),jH=F*(D-H)+R*(A-H)+L*(C-H),j1=F*(H-A)+R*(D-A)+L*(C-A),j2=F*(A-D)+R*(H-D)+L*(C-D),jL=L*(H+A+D-3*C),p=a*j1+b*j2,q=-E*jH,qm=E*jL,qc=(E-a)*j1+(E-b)*j2,w=(Tc/Tm-1)*qm;ck(Math.abs(jH+j1+j2+jL)<1e-10&&Math.abs(q-p-qc-qm)<1e-12,"ledger");ck(qc/Tc+qm/Tm-q/Th>=-1e-14&&c*q-(p-w)>=-1e-12,"entropy");return {p,q,qm,w,net:p-w};}
let controls=0;for(let E of [.02,.035,.05,.08,.1])for(let a of [0,.001,.003,.008,.014])for(let b of [0,a/2,a])for(let i=0;i<=20;i++)for(let j=0;j<=20-i;j++){
 let F=i/20,R=j/20,L=1-F-R;if(Math.abs(F-R)>L+1e-12)continue;
 let z=ledger(E,a,b,F,R,L,Tc),H=n(E,Th),A=n(E,Tc,a),D=n(E,Tc,b),C=n(E,Tc);
 for(let l of [0,c/4,c/2,3*c/4,c]){let U=(a-l*E)*(H-A),V=(b-l*E)*(H-D);ck(z.p-l*z.q<=Math.max(0,U,V)+1e-12,"reciprocal dual dominance");controls++;}
 for(let Tm of [100,150,175,250]){let v=ledger(E,a,b,F,R,L,Tm),d=C-n(E,Tm);ck(Math.abs(v.p-z.p+L*(a+b)*d)<1e-12&&Math.abs(v.q-z.q-L*E*d)<1e-12&&v.w>=-1e-12&&v.net<=z.p+1e-12,"cooling comparison");}
}
for(let [a,b] of [[.007,.003],[.003,.0015]]){
lines.push("Synthetic router F=.90 R=.01 loss=.09, fixed biases "+(a*1000)+"/"+(b*1000)+" mV; same S at every temperature by assumption. 20-100 meV, one spectral channel. Tm K | gross pW | hot heat pW | cold-router heat pW | min refrigeration pW | net pW");
for(let T of [300,175,150,100]){let sums=[0,0,0,0,0];for(let i=0;i<3200;i++){let z=ledger(.02+(i+.5)*.08/3200,a,b,.9,.01,.09,T);[z.p,z.q,z.qm,z.w,z.net].forEach((v,j)=>sums[j]+=v*.08/3200*scale);}lines.push([T,...sums].map(x=>x.toFixed(8)).join(" "));}
}
lines.push("PASS "+tests+" Hall-phase envelope checks, "+controls+" heat-dual dominance cases and "+(controls/5*4)+" paired cooling comparisons; photon, work, heat and entropy ledgers.");
return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
