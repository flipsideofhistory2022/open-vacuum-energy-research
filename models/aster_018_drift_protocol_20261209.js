// ASTER-018: dependency-free Node.js
function main(){
 const ck=(x,m)=>{if(!x)throw Error(m)},V=Math.sqrt(1.4*10000),Ru=10100,g=.01,eps=.5,N=.03,C=.68,F=3,valid=50/60;
 const cases=[["AB",[1,-1],1,8],["ABBA",[1,-1,-1,1],2,2],["ABBABAAB",[1,-1,-1,1,-1,1,1,-1],3,.5]];
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function coeff(s,r){let w=s.map(x=>x/s.length);for(let j=0;j<r;j++){ck(Math.abs(w.reduce((a,b)=>a+b))<1e-12,"zero moment");let acc=0;w=w.slice(0,-1).map(x=>acc+=x);}return w.map(x=>x*(-1)**r);}
 function delta(b,r){for(let j=0;j<r;j++)b=b.slice(1).map((x,i)=>x-b[i]);return b;}
 function synth(n,r,d,base){let z=[...d];for(let j=r-1;j>=0;j--){let a=[base[j]];for(let x of z)a.push(a[a.length-1]+x);z=a;}ck(z.length===n,"length");return z;}
 let lines=["ASTER-018 synthetic sense-reversal protocol, not measured data.","sequence | order | l1 drift kernel | drift uV | total error uV | DC lower pW | full-time net lower pW | residual 4h nJ | crossing hours"];let tests=0;
 for(const [name,s,r,D] of cases){let n=s.length,w=s.map(x=>x/n),a=coeff(s,r),L=a.reduce((p,x)=>p+Math.abs(x),0),bound=L*D,err=eps+bound;
  for(let j=0;j<r;j++)ck(Math.abs(dot(w,s.map((_,i)=>i**j)))<1e-12,"moment");
  let dc=(Math.max(0,V-err)/(1+g))**2/Ru,net=valid*dc-N;
  lines.push([name,r,L,bound,err,dc,net,14.4*(net-C)-F,F/(3.6*(net-C))].map(x=>typeof x==="number"?x.toFixed(9):x).join(" "));
  for(let mask=0;mask<2**(n-r);mask++){let d=a.map((_,i)=>D*((mask>>i)&1?1:-1)),b=synth(n,r,d,[12,-3,4]);ck(Math.abs(dot(w,b)-dot(a,delta(b,r)))<1e-10,"summation");ck(Math.abs(dot(w,b))<=bound+1e-10,"drift");
   for(let eMask=0;eMask<2**n;eMask++){let e=s.map((_,i)=>eps*((eMask>>i)&1?1:-1));for(let gain of [-g,g])for(let u of [0,10,V,-V]){let y=s.map((x,i)=>(1+gain)*x*u+b[i]+e[i]),estimate=dot(w,y),lo=Math.max(0,Math.abs(estimate)-err)/(1+g);ck(lo<=Math.abs(u)+1e-10,"voltage bound");tests++;}}
  }
  // Tight drift witness
  let b=synth(n,r,a.map(x=>D*Math.sign(x)),[0,0,0]);ck(Math.abs(dot(w,b)-bound)<1e-10,"tight");
  // Reversal-correlated systematic cannot be identified from readings alone.
  ck(Math.abs(dot(w,s.map(x=>x*V))-V)<1e-10,"correlated offset counterexample");
 }
 lines.push("Duty-cycle sensitivity for third-difference sequence (same hypothetical mean/error):");
 let dc=(V-1)**2/(1+g)**2/Ru;
 for(let validSec of [10,20,30,40,50,60]){let net=validSec/60*dc-N;lines.push([validSec,net,14.4*(net-C)-F].map(x=>x.toFixed(9)).join(" "));}
 lines.push("PASS "+tests+" bounded-error corner cases; finite-difference moments, exact drift kernels, tight witnesses, reversal-correlated null; 6 duty-cycle cases.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
