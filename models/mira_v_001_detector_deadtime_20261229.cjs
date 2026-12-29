// MIRA-V-001: exact discrete-time nonparalyzable dead-time bound.
function run() {
  function detect(events,tau) {
    let next=0; const clicks=[];
    for (const t of events) if(t>=next){clicks.push(t);next=t+tau;}
    return clicks;
  }
  function upper(clicks,T,tau,delta) {
    let m=0;
    for(let i=0;i<clicks.length;i++){
      const t=clicks[i];
      const dead=Math.floor((tau-1)/delta);
      const end=i+1<clicks.length
        ? Math.floor((clicks[i+1]-t)/delta)-1
        : Math.floor((T-1-t)/delta);
      m+=Math.max(0,Math.min(dead,end));
    }
    return m;
  }
  function build(clicks,T,tau,delta) {
    const events=[];
    for(let i=0;i<clicks.length;i++){
      const t=clicks[i]; events.push(t);
      const n=upper([t],i+1<clicks.length?clicks[i+1]-delta+1:T,tau,delta);
      for(let k=1;k<=n;k++)events.push(t+k*delta);
    }
    return events;
  }
  let checks=0,validStreams=0,signatures=0,fixtures=0;
  function ck(x,msg){checks++;if(!x)throw new Error(msg);}
  const same=(a,b)=>a.join(',')===b.join(',');
  for(const T of [8,12,14])for(const tau of [2,3,4,5,6])for(const delta of [1,2,3,4,5]){
    fixtures++;
    const groups=new Map();
    for(let mask=0;mask<(1<<T);mask++){
      let ev=[], last=-delta, valid=true;
      for(let t=0;t<T;t++)if(mask&(1<<t)){
        if(t-last<delta){valid=false;break;}
        ev.push(t);last=t;
      }
      if(!valid)continue;
      validStreams++;
      const cl=detect(ev,tau), missed=ev.length-cl.length,k=cl.join(',');
      const g=groups.get(k)||{cl,max:-1,min:Infinity};
      g.max=Math.max(g.max,missed);g.min=Math.min(g.min,missed);groups.set(k,g);
      ck(missed<=upper(cl,T,tau,delta),"underbound");
    }
    for(const g of groups.values()){
      signatures++;
      const u=upper(g.cl,T,tau,delta);
      ck(g.max===u,"not sharp");ck(g.min===0,"min not zero");
      const ev=build(g.cl,T,tau,delta);
      ck(same(detect(ev,tau),g.cl),"construction trace");
      ck(ev.length-g.cl.length===u,"construction count");
      ck(ev.every((t,i)=>t>=0&&t<T&&(!i||t-ev[i-1]>=delta)),"construction spacing");
    }
  }
  const T=50,tau=10,delta=2,clicks=[0,10,20,30,40],dense=build(clicks,T,tau,delta),m=upper(clicks,T,tau,delta);
  const trueOutput=25,naiveResidual=trueOutput-clicks.length,correctedLower=trueOutput-clicks.length-m;
  ck(m===20&&same(detect(dense,tau),clicks),"dense fixture");
  ck(naiveResidual===20&&correctedLower===0,"energy control");
  // Signed lower bound for measured output (with no false clicks), upper input from missing-count energy caps.
  ck(upper([0,10],11,10,3)===2,"endpoint successor tightens dead-time bound");
  ck(upper([],20,10,2)===0,"live initial detector empty trace");
  ck(upper([0,10,20],21,10,10)===0,"spacing >= dead time");
  return {fixtures,validStreams,signatures,checks,example:{T,tau,delta,clicks,dense,maxMissed:m,observedInput:clicks.length,trueInput:dense.length,trueOutput,naiveResidual,correctedLower,apparentOutputInputRatio:trueOutput/clicks.length}};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
