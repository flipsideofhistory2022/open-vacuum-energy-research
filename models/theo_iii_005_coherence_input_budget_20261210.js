function run(log){
 const entropy=r=>{let p=(1+r)/2;return -(p?p*Math.log(p):0)-(p<1?(1-p)*Math.log(1-p):0)};
 function er(p,y){return (2*p-1+Math.hypot(2*p-1,y))/2}
 function cycle(p,y,r,theta){const c=Math.cos(theta),s=Math.sin(theta);return [c*c*(c*c*p+s*s/2-c*s*r*y/2),c*(c*y-s*r*(1-2*p))]}
 const theta=.2,r=.8;
 let a=[0,0],b=[0,0],hot=0,cold=0;
 for(let n=1;n<=8;n++){
  const p=a[0],y=a[1],c=Math.cos(theta),s=Math.sin(theta),mid=c*c*p+s*s/2-c*s*r*y/2;
  a=cycle(...a,r,theta);b=cycle(...b,0,theta);
  hot+=.5+p-mid;cold+=mid-a[0];
  log(`n=${n} coherent_energy=${a[0].toFixed(9)} incoherent_energy=${b[0].toFixed(9)} coherent_ergotropy=${er(...a).toFixed(9)} direct_input_ergotropy=${(n*r/2).toFixed(9)}`)
 }
 log(`8-cycle energy ratio=${(a[0]/b[0]).toFixed(9)}; stored ergotropy/direct=${(er(...a)/(8*r/2)).toFixed(9)}; extra energy/direct=${((a[0]-b[0])/(8*r/2)).toFixed(9)}`);
 log(`Incoming energy=4 gap units; outgoing hot=${hot.toFixed(9)}, outgoing cold=${cold.toFixed(9)}, battery=${a[0].toFixed(9)}, balance residual=${(4-hot-cold-a[0]).toExponential(6)}`);
 log(`Coherence entropy deficit per hot packet=${(entropy(0)-entropy(r)).toFixed(9)} nats; 8 packets=${(8*(entropy(0)-entropy(r))).toFixed(9)} nats`);
 let seed=31;const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let j=0;j<10000;j++){
  let p=u(),y=(2*u()-1)*2*Math.sqrt(p*(1-p)),r=u(),t=Math.PI*u();
  const [p2,y2]=cycle(p,y,r,t);
  if(p2< -1e-12||p2>1+1e-12||Math.hypot(2*p2-1,y2)>1+1e-12||er(p2,y2)>1+1e-12)throw Error("state");
  let F=entropy(0)-entropy(r);if(F<r*r/2-1e-12)throw Error("coherence bound");
 }
 if(Math.abs(4-hot-cold-a[0])>1e-12)throw Error("energy ledger");
 log("PASS 10000 state positivity and entropy bounds; eight-cycle energy ledger.");
}
run(console.log);
