// TALOS-014: phase-dephased thermal routing; positive-coefficient joint photon distribution.
function main(){
 const ck=(b,m)=>{if(!b)throw Error(m)},S=n=>(1+n)*Math.log1p(n)-(n>0?n*Math.log(n):0),h=6.62607015e-34,kB=1.380649e-23,Tc=300,E=h*1e13,x=E/(kB*Tc),nc=1/Math.expm1(x),scale=kB*Tc*1e9*1e12;
 function calc(Th,s,ea,eb,K){
  let nh=1/Math.expm1(E/(kB*Th)),d=nh-nc,a=s*ea,b=(1-s)*eb,n1=nc+a*d,n2=nc+b*d,c2=a*b*d*d,det=n1*n2-c2,D=1+n1+n2+det,A=(n1+det)/D,B=(n2+det)/D,G=c2/(D*D),p0=1/D;
  const q1=n1/(1+n1),q2=n2/(1+n2),nb=nc+(a+b)*d;
  let mass=0,m1=0,m2=0,cross=0,H=0,I=0,rec=0,rows=Array(K).fill(0),cols=Array(K).fill(0),P=Array.from({length:K},()=>Array(K).fill(0));
  for(let i=0;i<K;i++)for(let j=0;j<K;j++){
   let term=p0*A**i*B**j,p=term;
   for(let l=0;l<Math.min(i,j);l++){term*=((i-l)*(j-l)/((l+1)**2))*G/(A*B);p+=term;}
   P[i][j]=p;mass+=p;rows[i]+=p;cols[j]+=p;m1+=i*p;m2+=j*p;cross+=i*j*p;if(p>0){H-=p*Math.log(p);let lp=-Math.log1p(n1)-Math.log1p(n2)+i*Math.log(q1)+j*Math.log(q2);I+=p*(Math.log(p)-lp);}
   let alt=i===0&&j===0?p0:(i?A*P[i-1][j]:0)+(j?B*P[i][j-1]:0)-(i&&j?det/D*P[i-1][j-1]:0);rec=Math.max(rec,Math.abs(p-alt));
  }
  const Sc=S(n1)+S(n2),Sj=S(nb)+S(nc),local=x*(a+b)*d-Sc+2*S(nc),joint=x*(a+b)*d-Sj+2*S(nc),deph=local+I,loss=joint-deph,gaussI=Sc-Sj;
  let marginal=0;for(let i=0;i<K;i++)marginal=Math.max(marginal,Math.abs(rows[i]-(1-q1)*q1**i),Math.abs(cols[i]-(1-q2)*q2**i));
  ck(Math.abs(mass-1)<1e-9&&Math.abs(m1-n1)<1e-8&&Math.abs(m2-n2)<1e-8&&Math.abs(cross-(n1*n2+c2))<1e-7&&rec<1e-12&&marginal<1e-9,"distribution");
  ck(Math.abs(I-(Sc-H))<1e-8&&I>=-1e-10&&loss>=-1e-10&&deph>=local-1e-10,"entropy/exergy");
  return {Th,s,ea,eb,K,n1,n2,nb,c2,mass,H,I,gaussI,local,joint,deph,loss,g2:1+c2/(n1*n2),retainedCorrelation:gaussI>1e-12?I/gaussI:null,local_pW:local*scale,joint_pW:joint*scale,deph_pW:deph*scale,rec,marginal};
 }
 let cases=[],maxRef=0,maxRec=0,maxMarg=0;
 for(let Th of [300,301,310,350,600])for(let [s,ea,eb] of [[.5,1,1],[.5,.8,.8],[.5,.8,.2],[.1,1,1],[1,1,1]]){
  let a=calc(Th,s,ea,eb,48),b=calc(Th,s,ea,eb,96);
  let err=Math.max(...["I","H","deph","loss"].map(z=>Math.abs(a[z]-b[z])));ck(err<1e-8,"refinement");maxRef=Math.max(maxRef,err);maxRec=Math.max(maxRec,a.rec,b.rec);maxMarg=Math.max(maxMarg,a.marginal,b.marginal);cases.push({coarse:a,fine:b});
 }
 const near=cases.filter(z=>z.fine.s===.5&&z.fine.ea===1&&z.fine.eb===1&&z.fine.Th>300).map(z=>{let v=z.fine,pred=v.c2**2/(2*nc**2*(1+nc)**2);return {Th:v.Th,pred,actual:v.I,ratio:v.I/pred};});
 return {status:"PASS",startingCommit:"7fc8598a715880e102b68a1377445e3651b85a71",reviewedRefresh:"0916e14e2b61e43497e989fd4543847abbe5e7ad",runtime:"ECMAScript isolate; version unavailable",nc,scale,cases,maxRef,maxRec,maxMarg,near};
}
if(typeof console!=="undefined")console.log(JSON.stringify(main(),null,2));
