function run(){
 const out=["JANUS-II-013: passive three-loop loss redistribution at fixed RMS source current."];
 const check=(v,m)=>{if(!v)throw Error(m)};
 function calc(I,R1,R2,Rw,RL,a,b){
  const R3=Rw+RL,D=R2+b*b/R3,i2=a*I/D,i3=b*i2/R3;
  const old=I*I*a*a/R2,now=I*I*a*a/D,p2=R2*i2*i2,pw=Rw*i3*i3,pl=RL*i3*i3,delta=now-old,saved=old-p2;
  const scale=Math.max(old,now,1e-30);
  check(Math.abs(now-p2-pw-pl)<1e-12*scale,"loaded ledger");
  check(Math.abs(delta-(pw+pl-saved))<1e-12*scale,"difference ledger");
  check(delta<=1e-12*scale&&pl>=0&&saved+1e-12*scale>=pl+pw,"sign");
  return {I,R1,R2,Rw,RL,a,b,oldSource:I*I*R1+old,newSource:I*I*R1+now,oldParasitic:old,newParasitic:p2,harvesterCopper:pw,useful:pl,deltaSource:delta,savedParasitic:saved,i2,i3};
 }
 const x=calc(5,.1,.01,.002,.008,.002,.01);out.push(JSON.stringify(x));
 const omega=2*Math.PI*50,L=.001;out.push(JSON.stringify({frequency_Hz:50,self_L_H:L,M12_H:x.a/omega,M23_H:x.b/omega,C_F:1/(omega*omega*L),minInductanceEigen_H:L-Math.hypot(x.a,x.b)/omega}));
 let seed=1313;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const I=.1+10*u(),R1=.001+u(),R2=.001+u(),Rw=.001+u(),RL=.001+u(),a=.001+.1*u(),b=.1*u();calc(I,R1,R2,Rw,RL,a,b);}
 out.push("PASS 10000 seeded passive power balance, differential ledger and sign checks.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
