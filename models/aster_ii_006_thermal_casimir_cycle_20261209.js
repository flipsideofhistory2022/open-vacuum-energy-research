function main(){
 const k=1.380649e-23,h=1.054571817e-34,c=299792458,zeta=1.2020569031595943,Th=350,Tc=300,far=10e-6,ck=(x,s)=>{if(!x)throw Error(s)},fmt=x=>x.toExponential(9);
 function fs(d,T){let a=4*Math.PI*d*k*T/(h*c),G=zeta/2,H=0;for(let m=1;m<=Math.ceil(45/a);m++){let q=Math.exp(-m*a),b=-Math.expm1(-m*a);G+=q/(b*m**3)+a*q/(m*m*b*b);H+=a*a*q*(1+q)/(m*b**3)}return {F:-k*T*G/(4*Math.PI*d*d),S:k*(G-H)/(4*Math.PI*d*d)}}
 function W(d,t1=Tc,t2=Th){return fs(far,t2).F-fs(d,t2).F-fs(far,t1).F+fs(d,t1).F}
 let o=["ASTER-II-006 ideal thermal Casimir cycle; model only.","Near gap nm | hot closure J/m2 | net cycle J/m2 | hot isotherm heat J/m2 | net cycle pJ per cm2"];
 for(let d of [33,100,300,1000,3000,5000,9000]){let n=d*1e-9,fn=fs(n,Th),ff=fs(far,Th),w=W(n);o.push([d,ff.F-fn.F,w,Th*(fn.S-ff.S),w*1e8].map(fmt).join(" "))}
 let d=33e-9,w=W(d),C=2*19300*100e-9*129,heat=C*(Th-Tc),close=fs(far,Th).F-fs(d,Th).F;o.push(`100 nm Au films, illustrative bulk rho=19300 kg/m3, cp=129 J/kg/K; sensible heat J/m2 ${fmt(heat)}; W/sensible heat ${fmt(w/heat)}`);o.push(`1 cm2 at 1 Hz ideal gross power W ${fmt(w*1e-4)}; mechanical loss budget fraction of closing work ${fmt(w/close)}`);
 let seed=313,r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<500;i++){let d=(.033+8*r())*1e-6,T=200+250*r(),dt=.02,s=fs(d,T).S,num=-(fs(d,T+dt).F-fs(d,T-dt).F)/(2*dt);ck(Math.abs(s-num)<1e-17+1e-5*Math.abs(s),"entropy derivative");ck(Math.abs(W(d,T,T))<1e-18,"iso");let a=T,b=T+50,N=40,integ=0;for(let j=0;j<=N;j++){let x=a+(b-a)*j/N;integ+=(j===0||j===N?1:j%2?4:2)*(fs(d,x).S-fs(far,x).S)}integ*= (b-a)/(3*N);let w=W(d,a,b);ck(Math.abs(w-integ)<1e-9*Math.max(Math.abs(w),1e-9),"integral");
 let nc=fs(d,a),nh=fs(d,b),fc=fs(far,a),fh=fs(far,b),U=(x,t)=>x.F+t*x.S,Qh=b*(nh.S-fh.S),Qc=a*(fc.S-nc.S),Qn=U(nc,a)-U(nh,b),Qf=U(fh,b)-U(fc,a);ck(Math.abs(Qh+Qc+Qn+Qf-w)<1e-17,"energy closure");ck(Math.abs(nh.S-fh.S+nc.S-nh.S+fc.S-nc.S+fh.S-fc.S)<1e-23,"entropy state closure");
 }
 o.push("PASS 500 derivative, isothermal-cycle, entropy-integral and signed heat/work ledger cases.");return o.join("\n")+"\n"
}
console.log(main().trimEnd());
