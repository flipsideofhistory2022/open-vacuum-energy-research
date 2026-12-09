function run(){
 const lines=[],say=s=>lines.push(s),check=(x,m)=>{if(!x)throw Error(m)};
 function tc(Ts,Td,r){return Td<=Ts?Ts:(Ts-r*Td)/(1-r)}
 for(const Ts of [6.6,7.2,8]){const old=6.4,neu=6.53; say(`Illustrative Tc ${old}->${neu} K, intrinsic Ts=${Ts} K, required CDW order-square reduction=${((neu-old)/(Ts-old)*100).toFixed(6)}%`)}
 for(const r of [.1,.25,.5,.8]){
  const Ts=100,old=77,neu=90,Td=old+(Ts-old)/r,TdNew=neu+(Ts-neu)/r;
  say(`Hypothetical 77->90 K, Ts=100 K, r=${r}, Td_initial=${Td.toFixed(6)} K, Td_shift=${(Td-TdNew).toFixed(6)} K, check=${tc(Ts,TdNew,r).toFixed(6)} K`);
 }
 for(const [a,b] of [[6.4,6.53],[77,90],[77,81.158]]){
  const Ta=300,loadcap=(Ta/a-1)/(Ta/b-1)-1;
  say(`T0=${a} K T1=${b} K ideal refrigeration work reduction at same load=${(1-(Ta/b-1)/(Ta/a-1))*100}% extra cold load cap=${loadcap*100}%`);
 }
 let seed=98765;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<10000;i++){
  const Ts=1+100*rand(),r=.01+.98*rand(),Td=Ts+Ts*(1-r)*rand()*.9/r,d=2*(Td-Ts)*rand(),Td1=Td-d;
  const t0=tc(Ts,Td,r),t1=tc(Ts,Td1,r),y0=Math.max(Td-t0,0),y1=Math.max(Td1-t1,0);
  check(t1>=t0-1e-10&&t1<=Ts+1e-10,"monotonic cap");
  check(Math.abs(t1-t0-r*(y0-y1))<1e-9,"onset identity");
  check(Math.abs(t1-t0-Math.min(Ts-t0,r*d/(1-r)))<1e-9,"shift");
  const bs=1+r*r,bd=1,g=r,as=1,ad=1;
  const F=(T,Td,x,y)=>(T-Ts)*x+(T-Td)*y+.5*bs*x*x+.5*bd*y*y+g*x*y;
  for(const T of [t1-1e-4,t1+1e-4]){
   const A=T-Ts,B=T-Td1,det=bs*bd-g*g;
   const candidates=[[0,0],[Math.max(-A/bs,0),0],[0,Math.max(-B/bd,0)]];
   const x=(-A*bd+g*B)/det,y=(-B*bs+g*A)/det;if(x>=0&&y>=0)candidates.push([x,y]);
   const best=candidates.reduce((m,z)=>F(T,Td1,...z)<F(T,Td1,...m)?z:m);
   check(T<t1?best[0]>0:best[0]===0,"global free-energy onset");
  }
 }
 say("10000 randomized onset/ceiling identities and 20000 global free-energy minimization checks passed.");
 return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
