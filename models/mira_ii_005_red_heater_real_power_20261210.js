function audit(){
 const rows=[],assert=(x,m)=>{if(!x)throw Error(m)};
 const N=1024,cycles=100,V=230,R=40;
 for(const on of [1,10,25,50,100]){
  const sums=[0,0,0,0,0];
  for(let c=0;c<cycles;c++)for(let k=0;k<N;k++){
   const v=Math.SQRT2*V*Math.sin(2*Math.PI*(k+.5)/N),vh=c<on?v:0,i=vh/R;
   sums[0]+=v*v;sums[1]+=vh*vh;sums[2]+=i*i;sums[3]+=v*i;sums[4]+=vh*i;
  }
  const [vs2,vh2,i2,p,ph]=sums.map(x=>x/(cycles*N)),d=on/cycles,app=Math.sqrt(vs2*i2),apph=Math.sqrt(vh2*i2),near=(a,b)=>Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b));
  assert(near(p,d*V*V/R),"power");assert(near(p,ph),"ideal relay balance");assert(near(apph,p),"heater plane");assert(near(p/app,Math.sqrt(d)),"upstream pf");assert(p<=app+1e-8,"Cauchy bound");
  rows.push({duty:d,real_W:p,upstream_VA:app,heater_VA:apph,upstream_PF:p/app});
 }
 const cases=[{name:"B",gross_W:1.98,proxy:1283.4},{name:"D",gross_W:3.3,proxy:1518}].map(x=>({...x,conditional_gross_ratio_percent:100*x.gross_W/x.proxy,break_even_PF:x.gross_W/x.proxy,ideal_burst_duty_at_break_even:(x.gross_W/x.proxy)**2,conditional_ratio_percent_if_PF_half:200*x.gross_W/x.proxy}));
 return {rows,cases,checks:25,scope:"synthetic ideal switched resistor; paper-scale inputs from contributor report only"};
}
console.log(JSON.stringify(audit(),null,2));
