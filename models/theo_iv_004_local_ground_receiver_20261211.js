// Reproduce: node models/theo_iv_004_local_ground_receiver_20261211.js
function run(){
 const check=(ok,m)=>{if(!ok)throw Error(m)}, tol=1e-11;
 const h=p=>p>0&&p<1?-p*Math.log(p)-(1-p)*Math.log1p(-p):0;
 function calc(a,b,g,t){
  const m=(a+b)/2,R=Math.hypot(m,g),p=g*g/(2*R*(R+m)),c=Math.cos(t),s=Math.sin(t);
  const E0=m-R, V0=-g*g/R, out=a*p*s*s, Vchange=-V0*(1-c), delta=Vchange-out;
  // Direct explicit state amplitudes in basis A B C; exchange |110> -> -i|011>.
  const u=Math.sqrt(1-p),v=-Math.sqrt(p);
  const amp=[u,v*c,v*s]; // last component imaginary; three occupied basis states 000,110,011
  const Eab=(a+b)*amp[1]**2+b*amp[2]**2+2*g*amp[0]*amp[1], Ec=a*amp[2]**2;
  const pc=p*s*s, eta=Vchange>1e-14?out/Vchange:null, bound=a/(a+b);
  check(Math.abs(amp.reduce((z,x)=>z+x*x,0)-1)<tol,"norm");
  check(Math.abs(Eab-E0-delta)<tol*Math.max(1,R)&&Math.abs(Ec-out)<tol&&Math.abs(Eab+Ec-E0-Vchange)<tol*Math.max(1,R),"energy");
  check(delta>=-tol&&out>=0&&pc<=.5+tol&&(eta===null||eta<=bound+tol),"ground/ratio/passivity");
  const f=out-a*h(pc); // kBTref=a, illustrative
  return {a,b,g,t,p,E0,out,control:Vchange,ABincrease:delta,ratio:eta,ratioCeiling:bound,receiverErgotropy:0,receiverFreeEnergyChangeAtKT_a:f};
 }
 let rows=[];for(const [a,b] of [[1,1],[1,4],[4,1]])for(const g of [0,.2,1,4])for(const t of [0,Math.PI/8,Math.PI/2,Math.PI])rows.push(calc(a,b,g,t));
 let max=0;for(let i=0;i<1000;i++){let a=.1+(i%31)/7,b=.1+(i%47)/9,g=(i%53)/8,t=(i%71)*Math.PI/70;let r=calc(a,b,g,t);max=Math.max(max,Math.abs(r.control-r.out-r.ABincrease));}
 return {status:"PASS",units:"arbitrary consistent energy units; angle dimensionless",rows,additionalChecks:1000,maxLedgerResidual:max};
}
console.log(JSON.stringify(run(),null,2));
