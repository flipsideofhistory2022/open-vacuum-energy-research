function run(){
 const h=6.62607015e-34,k=1.380649e-23,T=.1,lines=[];
 const say=s=>lines.push(s),assert=(a,m)=>{if(!a)throw Error(m)};
 function area(t,L,R){return 2*Math.PI*L*R/(L+R)*t*t/(t*t+L*R/4)}
 function trans(d,t,L,R){return L*R*t*t/((d*d-t*t-L*R/4)**2+d*d*(L+R)**2/4)}
 const GQ=Math.PI**2*k*k*T/(3*h);
 say(`T=${T} K, one-channel quantum=${GQ.toExponential(9)} W/K`);
 for(const N of [4,8,12,16,20]){
  const r=.5,tHz=1e9*(1-r*r)*r**N/(1-r**(2*N));
  const G=k*Math.PI*tHz;
  const fixed=area(tHz,1e8,1e8)*k;
  assert(Math.abs(trans(0,tHz,2*tHz,2*tHz)-1)<1e-12,"match");
  say(`cells=${N} projected_t/h_Hz=${tHz.toPrecision(9)} peak_T=1 max_G_W/K=${G.toExponential(9)} max_G/GQ=${(G/GQ).toExponential(9)} fixed_100MHz_area_bound_W/K=${fixed.toExponential(9)}`);
 }
 for(const L of [.05,.2,1,2,5,20])for(const R of [.05,.2,1,2,5,20]){
  let a=0;const n=65536,dx=Math.PI/n;
  for(let i=0;i<n;i++){const theta=-Math.PI/2+(i+.5)*dx,x=Math.tan(theta);a+=trans(x,1,L,R)*(1+x*x)*dx}
  assert(Math.abs(a/area(1,L,R)-1)<1e-8,"quadrature");
 }
 let seed=771;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){
  const t=10**(10*rand()-5),L=t*10**(8*rand()-4),R=t*10**(8*rand()-4),d=t*(8*rand()-4);
  assert(area(t,L,R)<=Math.PI*t*(1+1e-12),"area bound");
  assert(trans(d,t,L,R)<=1+1e-12,"unitarity");
  assert(Math.abs(area(t,2*t,2*t)/(Math.PI*t)-1)<1e-12,"attainment");
  const Th=.01+300*rand(),Tc=Th*(.01+.98*rand()),E=k*Th*(.001+40*rand());
  const n1=1/Math.expm1(E/(k*Th)),n2=1/Math.expm1(E/(k*Tc));
  assert(E*(n1-n2)>=0 && E*(n1-n2)<=k*(Th-Tc)*(1+1e-12),"thermal kernel");
 }
 say("36 independent numerical integrals and 10000 random bandwidth, passivity and thermal-kernel checks passed.");
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
