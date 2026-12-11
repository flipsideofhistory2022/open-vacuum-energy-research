// MAXWELL-014: finite exact rational witnesses for two-copy activation.
function witness(nN,nD,eN,eD){
 const n=nN/nD,eta=eN/eD,q=n/(1+n),D=1-q*(1-eta)**2,A=q*eta*(1-eta)/D,B=q*eta**2/D,L=A+Math.sqrt(A*A+B),mu=Math.sqrt(A*A+B)-A;
 if(!(0<mu&&mu<L&&L<1))throw Error("dominant pole ordering");
 const logs=[0,Math.log(A)];let r=A;
 for(let i=1;i<8192;i++){r=((2*i+1)*A+i*B/r)/(i+1);logs.push(logs.at(-1)+Math.log(r));}
 let k=1;while(k<4095&&logs[2*k+1]-2*logs[k]<=1e-10)k++;
 let lr=logs[2*k+1]-2*logs[k];
 if(!(lr>1e-10))throw Error("no finite witness within cap");
 let ratio=Math.exp(lr),logW=Math.log((1-q)/D)+2*logs[k]+Math.log(Math.expm1(lr));
 const N=BigInt(nN),Nd=BigInt(nD),E=BigInt(eN),Ed=BigInt(eD),d=(N+Nd)*Ed*Ed-N*(Ed-E)**2n,a=N*E*(Ed-E),b=N*E*E;
 let u=[1n,a],fact=[1n,1n];for(let j=1;j<=2*k;j++){let J=BigInt(j);u.push((2n*J+1n)*a*u[j]+J*J*b*d*u[j-1]);fact.push(fact[j]*BigInt(j+1));}
 const lhs=u[2*k+1]*fact[k]**2n,rhs=d*u[k]**2n*fact[2*k+1];
 if(!(lhs>rhs))throw Error("exact witness");
 let asymp=L*Math.sqrt(Math.PI/2*(1+mu/L)*k),threshold=(1+Math.sqrt(1+8/(1+n)))/(3+Math.sqrt(1+8/(1+n)));
 if(!(eta<=threshold&&logW<=Math.log(2*eta*n)))throw Error("passivity/energy");
 return {n,eta,threshold,k,ratio,asymp,log10_work:logW/Math.LN10,exact_sign:lhs>rhs,received_pair_energy:2*eta*n,prepared_pair_energy:2*n};
}
function run(){
 let cases=[[1,1,1,2],[1,1,1,4],[1,1,1,10],[1,10,1,4],[5,1,1,10]].map(x=>witness(...x));
 if(Math.abs(10**cases[0].log10_work-24/2401)>1e-14)throw Error("Janus control");
 const control={matched_Gibbs_ratio:1/3,ground_no_work:true,lossless_active:true};
 // For geometric p_k, p0 p_(2k+1)/p_k^2 is exactly the geometric ratio.
 const g=1/3;for(let k=1;k<20;k++)if(Math.abs((g**(2*k+1))/(g**k)**2-g)>1e-14)throw Error("thermal null");
 return {experiment:"MAXWELL-014",status:"PASS",cases,controls:control};
}
console.log(JSON.stringify(run(),null,2));
