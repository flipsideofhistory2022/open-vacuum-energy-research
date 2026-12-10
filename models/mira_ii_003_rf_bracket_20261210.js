function audit(){
 const G=1/280,b=300,A=.001,B=.001,D=2e-6,rows=[];
 const assert=(v,m)=>{if(!v)throw Error(m)};
 for(const R of [680,2200])for(const phi of [0,Math.PI/2,Math.PI]){
  const m2=(A*A+B*B)/2,m3=3*A*A*B*Math.cos(phi)/4;
  const F=d=>b*d**3+(G+1/R+3*b*m2)*d+b*m3;
  let lo=-.001,hi=.001;for(let k=0;k<70;k++){let d=(lo+hi)/2;if(F(d)<0)lo=d;else hi=d}
  const root=(lo+hi)/2,N=65536,M=A+B+D,L=G+3*b*M*M,S=A+2*B,delta=2*Math.PI/N,E=L*S*delta/4;
  const estimate=d=>{let sum=0;for(let k=0;k<N;k++){let t=(k+.5)*delta,u=A*Math.cos(t)+B*Math.cos(2*t+phi);sum+=G*(d+u)+b*(d+u)**3}return sum/N+d/R};
  const minus=estimate(-D),plus=estimate(D),cert=minus+E<=0&&plus-E>=0;
  assert(Math.abs(minus-F(-D))<=E&&Math.abs(plus-F(D))<=E,"quadrature");
  assert(!cert||Math.abs(root)<=D+1e-15,"bracket");
  assert(Math.abs(root)<=Math.abs(F(0))/(G+1/R)+1e-15,"monotone cap");
  assert(cert===(phi===Math.PI/2),"fixture decision");
  rows.push({R,phase_deg:phi*180/Math.PI,root_uV:root*1e6,F_minus_nA:minus*1e9,F_plus_nA:plus*1e9,quadrature_cap_nA:E*1e9,certified_within_illustrative_2uV:cert});
 }
 return {rows,checks:24,samples_per_endpoint:65536,scope:"synthetic Janus-II-002 fixture, exact parameters; no physical measurement"};
}
console.log(JSON.stringify(audit(),null,2));
