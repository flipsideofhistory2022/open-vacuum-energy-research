function run(log){
 const h=6.62607015e-34,c=299792458,k=1.380649e-23,f=c/16.6e-6,E=h*f,eta=.035;
 const n=T=>1/Math.expm1(E/(k*T));
 log(`lambda=16.6 um frequency=${f.toExponential(9)} Hz, E=${E.toExponential(9)} J`);
 for(const [t1,t2] of [[300,300],[300,295],[300,250],[350,300]]){
 const delta=eta*E*(n(t1)-n(t2));
 log(`T1=${t1} T2=${t2} delta_n=${(n(t1)-n(t2)).toFixed(12)} signed reversal Q(+)-Q(-)=${(-delta).toExponential(9)} W/Hz per paired spatial channel per polarization; absolute=${Math.abs(delta).toExponential(9)}`);
 }
 const H=n(350),N1=n(300),N2=n(250);
 for(const t of [0,.5,.965]){
 const e1=1-t-eta,e2=1-t,a1=e2,a2=e1;
 const Q=E*((e1+e2)*H-a1*N1-a2*N2),Qr=E*((e1+e2)*H-e1*N1-e2*N2);
 log(`synthetic t=${t} e1=${e1.toFixed(6)} e2=${e2.toFixed(6)} summed_emissivity=${(e1+e2).toFixed(6)} Qplus=${Q.toExponential(9)} Qminus=${Qr.toExponential(9)} Qdiff=${(Q-Qr).toExponential(9)} W/Hz`);
 }
 let seed=431;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let max=0;
 // S=U diag(s1,s2) V^T real contractive matrix, thermal return from row norm deficit.
 for(let i=0;i<10000;i++){
 let p=2*Math.PI*u(),q=2*Math.PI*u(),a=u(),b=u(),cp=Math.cos(p),sp=Math.sin(p),cq=Math.cos(q),sq=Math.sin(q);
 let S=[[cp*a*cq+sp*b*sq,cp*a*sq-sp*b*cq],[sp*a*cq-cp*b*sq,sp*a*sq+cp*b*cq]],M=S.map(row=>row.map(v=>v*v));
 let e=[1-M[0][0]-M[0][1],1-M[1][0]-M[1][1]],A=[1-M[0][0]-M[1][0],1-M[0][1]-M[1][1]];
 let H=u()*10,N=[u()*10,u()*10],J=e.map((v,j)=>M[j][0]*N[0]+M[j][1]*N[1]+v*H-N[j]);
 let Q=(e[0]+e[1])*H-A[0]*N[0]-A[1]*N[1],Qr=(A[0]+A[1])*H-e[0]*N[0]-e[1]*N[1],d=A.map((v,j)=>v-e[j]),bound=.5*(Math.abs(d[0])+Math.abs(d[1]))*Math.abs(N[0]-N[1]);
 let eq=e.map((v,j)=>M[j][0]*H+M[j][1]*H+v*H-H);
 let err=Math.max(Math.abs(e[0]+e[1]-A[0]-A[1]),Math.abs(Q-J[0]-J[1]),Math.abs(Q-Qr+d[0]*N[0]+d[1]*N[1]),Math.max(0,Math.abs(Q-Qr)-bound),...eq.map(Math.abs));
 max=Math.max(max,err);if(err>1e-11||Math.min(...e,...A)<-1e-12)throw Error("ledger");
 }
 log(`PASS 10000 random contractive scattering matrices, equilibrium, trace, field reversal and flux checks; max absolute normalized residual=${max.toExponential(6)}`);
}
run(console.log);
