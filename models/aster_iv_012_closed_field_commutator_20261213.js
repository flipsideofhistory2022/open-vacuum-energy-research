"use strict";
function experiment(){
 let checks=0,maxResidual=0; const eq=(a,b)=>{let d=Math.abs(a-b);maxResidual=Math.max(maxResidual,d);checks++;if(d>1e-10)throw Error("identity "+a+" "+b)};
 const branches=[[1,1],[1,-1],[-1,1],[-1,-1]], rows=[];
 // Independent Weyl composition on all four spin branches, followed by thermal characteristic function.
 for(const theta of [Math.PI/8,Math.PI/4,-Math.PI/4])for(const ratio of [.5,1,2])for(const n of [0,.5,2,10])for(const eps of [0,.01,.1,.3]){
  const alpha=Math.sqrt(Math.abs(theta)*ratio/2),beta=theta/(2*alpha),states=branches.map(([a,b])=>{let x=0,y=0,p=0;const energy=[0];for(const [dx,dy] of [[alpha*a,0],[0,beta*b],[-alpha*a,0],[0,-(1-eps)*beta*b]]){p+=dy*x-dx*y;x+=dx;y+=dy;energy.push(x*x+y*y)}
   eq(p,theta*a*b);eq(x,0);eq(y,eps*beta*b);return{x,y,p,energy}});
  const en=states[0].energy;const W=en.slice(1).map((x,i)=>x-en[i]);const gross=W.reduce((s,x)=>s+Math.max(0,x),0),recovered=W.reduce((s,x)=>s+Math.max(0,-x),0),net=W.reduce((s,x)=>s+x,0),visibility=Math.exp(-2*(2*n+1)*eps*eps*beta*beta);
  eq(gross,alpha*alpha+beta*beta);eq(net,eps*eps*beta*beta);eq(gross-recovered,net);
  // rho_ij = exp(i(p_i-p_j + Im(z_j* z_i))) exp[-(n+.5)|z_i-z_j|²]/4.
  const rho=states.map((s,i)=>states.map((t,j)=>{let phase=s.p-t.p+s.y*t.x-s.x*t.y,amp=Math.exp(-(n+.5)*((s.x-t.x)**2+(s.y-t.y)**2))/4;return[amp*Math.cos(phase),amp*Math.sin(phase)]}));
  const trace=rho.reduce((s,row,i)=>s+row[i][0],0);eq(trace,1);
  // expectation Y_A Z_B and Z_A Y_B using rho_ij O_ji; in basis z=+1,-1 Y_{-+}=i.
  let ya=0,yb=0,purity=0;
  for(let i=0;i<4;i++){ya-=branches[i][0]*branches[i][1]*rho[i][i^2][1];yb-=branches[i][0]*branches[i][1]*rho[i][i^1][1];for(let j=0;j<4;j++)purity+=rho[i][j][0]**2+rho[i][j][1]**2;}
  eq(ya,-Math.sin(2*theta));eq(yb,-visibility*Math.sin(2*theta));eq(purity,(1+visibility**2)/2);
  if(eps===0){eq(net,0);eq(visibility,1)}
  if(ratio===1)eq(gross,Math.abs(theta));
  rows.push({theta,ratio,n,eps,alpha,beta,energy:en,signedWork:W,gross,recovered,net,visibility,YA_ZB:ya,ZA_YB:yb,purity,negativity:Math.abs(Math.abs(theta)-Math.PI/4)<1e-12?visibility/2:null});
 }
 return {checks,maxResidual,cases:rows.length,selected:rows.filter(z=>z.theta===Math.PI/4&&z.ratio===1),reversal:rows.filter(z=>Math.abs(z.theta)===Math.PI/4&&z.ratio===1&&z.n===2&&z.eps===.1)};
}
console.log(JSON.stringify(experiment(),null,2));
