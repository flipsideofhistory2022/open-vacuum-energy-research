function calc(){
 let checks=0;function ck(b,m){if(!b)throw Error(m+" "+checks);checks++}
 function run(n,s,dt){
  const steps=Math.ceil(6/dt),h=6/steps,y=new Float64Array(n+1);y[0]=1;
  const v=Array.from({length:n},(_,k)=>Math.sqrt((1-k/n)*(s+k+1)*(k+1)));
  let a=v.map(x=>Math.cos(h*x/2)),b=v.map(x=>Math.sin(h*x/2)),c=v.map(x=>Math.cos(h*x)),d=v.map(x=>Math.sin(h*x));
  function rot(i,c,s){let u=y[i],v=y[i+1];y[i]=c*u-s*v;y[i+1]=s*u+c*v}
  function obs(t){let p=Array.from(y,x=>x*x),sum=p.reduce((x,z)=>x+z,0),m=p.reduce((x,z,i)=>x+i*z,0),pass=[...p].sort((a,b)=>b-a).reduce((x,z,i)=>x+i*z,0),S=-p.reduce((x,z)=>x+(z>0?z*Math.log(z):0),0);ck(Math.abs(sum-1)<1e-10,"norm");ck(m>=-1e-10&&m<=n+1e-10&&pass<=m+1e-10,"bounds");return {t,converted:m,fraction:m/n,signal_energy:s+m,signal_work:s+m-pass,net_signal_work:m-pass,net_pair_local_work:2*(m-pass),passive:pass,entropy:S,pump_remaining:n-m,seed_gain:s?(s+m)/s:null,global_energy:2*n+s}}
  let peak=obs(0),work=peak,firstHalf=null,firstHalfTime=null,early=null;for(let i=1;i<=steps;i++){for(let j=0;j<n;j+=2)rot(j,a[j],b[j]);for(let j=1;j<n;j+=2)rot(j,c[j],d[j]);for(let j=0;j<n;j+=2)rot(j,a[j],b[j]);if(i%Math.max(1,Math.round(.005/h))===0||i===steps){let z=obs(i*h);if(z.converted>peak.converted)peak=z;if(z.net_signal_work>work.net_signal_work)work=z;if(firstHalf===null&&z.fraction>=.5){firstHalf=z;firstHalfTime=z.t}if(early===null&&z.t>=.05-1e-10)early=z}}
  return {n,s,dt:h,peak,work,firstHalfTime,early}
 }
 let rows=[];for(let [n,s] of [[1,0],[4,0],[16,0],[32,0],[32,1],[32,4],[32,8],[31,2],[28,8],[24,16]]){
 let coarse=run(n,s,.001),fine=run(n,s,.0005);
 ck(Math.abs(coarse.peak.converted-fine.peak.converted)<.005,"peak refine");
 ck(Math.abs(coarse.work.net_signal_work-fine.work.net_signal_work)<.015,"work refine");
 if(n===1&&s===0)ck(Math.abs(fine.peak.converted-1)<1e-5,"n1");
 rows.push({...fine,peak_refinement:Math.abs(coarse.peak.converted-fine.peak.converted),work_refinement:Math.abs(coarse.work.net_signal_work-fine.work.net_signal_work)})
 }
 return {model:"resonant three-mode finite Fock pump; tau=g sqrt(n) t; signal seed Fock; symmetric bond splitting",rows,checks};
}
console.log(JSON.stringify(calc(),null,2));
