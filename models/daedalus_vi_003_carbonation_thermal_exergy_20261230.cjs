function analyze(){
 const q=76.8e3, t=25*60, peak=125, Th=293.15; // J per kg reported mass basis, seconds, W/kg, K
 const targets=[{D:100,S:0,E:1,L:0},{D:100,S:1,E:0,L:0}];
 const cases=[20,19,15,10,0].map(TcC=>{
  const Tc=TcC+273.15, eta=Math.max(0,1-Tc/Th), exergy=q*eta, heatMean=q/t;
  return {TcC,eta,heatMean_W_per_kg:heatMean,work_J_per_kg:exergy,work_mean_W_per_kg:exergy/t,work_peak_W_per_kg:peak*eta,
    targets:targets.map(v=>{const Gb=v.D+v.S+v.L,A=v.S+v.E;return {...v,Gb,A,net_W:v.D-v.E,
      ideal_reactive_mass_kg:exergy>0?Gb*t/exergy:null,ideal_throughput_kg_h:exergy>0?Gb*3600/exergy:null}})}
 });
 let n=0;function check(x){if(!x)throw Error("check "+n);n++}
 check(q===76800);check(t===1500);check(q/t===51.2);check(q/t<=peak);
 check(cases[0].eta===0&&cases[0].targets.every(x=>x.ideal_throughput_kg_h===null));
 for(let i=1;i<cases.length;i++){const c=cases[i];check(c.eta>cases[i-1].eta);check(c.work_J_per_kg<q);check(Math.abs(c.work_J_per_kg-q*(Th-(c.TcC+273.15))/Th)<1e-10);
 for(const x of c.targets){check(x.A===1&&x.D===100&&x.Gb-x.S-x.L===x.D);check(Math.abs(x.ideal_throughput_kg_h*c.work_J_per_kg-x.Gb*3600)<1e-8);check(Math.abs(x.ideal_reactive_mass_kg*c.work_mean_W_per_kg-x.Gb)<1e-10)}}
 return {inputs:{q_J_per_kg:q,batch_seconds:t,peak_W_per_kg:peak,source_K:Th},cases,assertions:n}
}
console.log(JSON.stringify(analyze(), null, 2));
