function run(){
 const te=1,tf=1.5,qe=4.5,qf=5,we=.8,wf=1,H=3.75;
 function optimize(t,u,q,r,w,z,h,eta){
  const pts=[[0,0],[Math.min(1/t,h/q),0],[0,Math.min(1/u,h/r)]],det=t*r-u*q;
  if(Math.abs(det)>1e-12){const x=(r-u*h)/det,y=(t*h-q)/det;if(x>=-1e-10&&y>=-1e-10)pts.push([Math.max(0,x),Math.max(0,y)]);}
  return pts.map(([x,y])=>({x,y,time:t*x+u*y,heat:q*x+r*y,red:w*x+z*y,total:w*x+z*y+eta*(h-q*x-r*y)})).sort((a,b)=>b.total-a.total);
 }
 const out=[],fmt=x=>Number(x.toFixed(9)),json=x=>JSON.stringify(x,(k,v)=>typeof v==="number"?fmt(v):v);
 out.push("JANUS-II-003 synthetic normalized cycle/heat allocation; not experimental data.");
 for(const eta of [0,.08,.16])out.push("eta="+eta+" vertices="+json(optimize(te,tf,qe,qf,we,wf,H,eta)));
 const a=optimize(te,tf,qe,qf,we,wf,H,0),m=a[0],f=a.find(p=>p.x===0&&p.y>0);
 out.push("mixed optimum="+json(m)+" improvement over either pure="+fmt(100*(m.red/f.red-1))+"%; crossover eta="+fmt((m.red-f.red)/(H-f.heat)));
 let seed=3003;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};let checks=0;
 for(let k=0;k<300;k++){
  const t=.2+2*rand(),u=.2+2*rand(),q=.5+5*rand(),r=.5+5*rand(),w=.25*q*rand(),z=.25*r*rand(),h=.1+8*rand(),eta=.25*rand(),best=optimize(t,u,q,r,w,z,h,eta)[0];
  if(best.time>1+1e-9||best.heat>h+1e-9||best.total>.25*h+1e-9)throw Error("feasibility/exergy");
  for(let i=0;i<=100;i++){let x=i/100*Math.min(1/t,h/q),ymax=Math.max(0,Math.min((1-t*x)/u,(h-q*x)/r));for(const y of [0,ymax]){if(w*x+z*y+eta*(h-q*x-r*y)>best.total+1e-9)throw Error("vertex optimum");checks++;}}
 }
 out.push("PASS 300 seeded feasibility/Carnot cases; "+checks+" feasible line-endpoint comparisons against vertex optimizer.");
 return out.join("\n")+"\n";
}
console.log(run().trimEnd());
