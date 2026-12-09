/* DAEDALUS-001. Run: node models/daedalus_001_hygropyro_20261209.js */
function model(){
 const C=12*8.8541878128e-12*.01/28e-6, omega=2*Math.PI/86400,A=.01*30e-6*5,B=A;
 const fmt=x=>x.toPrecision(8), lines=[], log=(...x)=>lines.push(x.join(" "));
 const opt=(g,a,b,phi)=>{const l=Math.hypot(g,omega*C);return l*omega**2*(a*a+b*b+2*a*b*Math.cos(phi))/(2*((g+l)**2+(omega*C)**2))};
 const dry=opt(0,A,0,0)+opt(0,0,B,0);
 log("C F",fmt(C),"omega*C S",fmt(omega*C),"Q amplitude C",fmt(A),"stress amplitude Pa",fmt(B/(.01*23e-12)));
 log("dry independent two full-size W",fmt(dry),"equal-total-film-area optimal dry separate W",fmt(dry/2));
 for(const R of [Infinity,1e13,1e12,1e11,1e10]){
  const g=1/R,l=Math.hypot(g,omega*C);
  for(const deg of [0,60,90,120,180]){
   const p=opt(g,A,B,deg*Math.PI/180);
   log("R_leak",R,"phase_deg",deg,"R_load",fmt(1/l),"P_W",fmt(p),"ratio_vs_2_dry",fmt(p/dry),"J_per_day",fmt(p*86400));
  }
 }
 log("max leakage G/(omega*C) beating two dry films at phase=0",.75,"min R_ohm",fmt(1/(.75*omega*C)));
 let maxRel=0, maxLedger=0, checks=0;
 for(let j=0;j<120;j++){
  const g=omega*C*(j%10)/3,l=Math.hypot(g,omega*C),phi=2*Math.PI*(j%17)/17,a=A*(.2+(j%7)/4),b=B*(.1+(j%11)/5);
  const G=g+l,den=G*G+(omega*C)**2,sr=a+b*Math.cos(phi),si=b*Math.sin(phi);
  // v(t)=Re[V exp(i theta)], V=-i omega S/(G+i omega C).
  const vr=(omega*si*G-omega**2*C*sr)/den,vi=(-omega*sr*G-omega**2*C*si)/den;
  let load=0,loss=0,wt=0,wh=0;const N=2048;
  for(let k=0;k<N;k++){
   const t=2*Math.PI*(k+.5)/N,v=vr*Math.cos(t)-vi*Math.sin(t);
   load+=l*v*v/N;loss+=g*v*v/N;wt+=v*omega*a*Math.sin(t)/N;wh+=v*omega*b*Math.sin(t+phi)/N;
  }
  const expected=opt(g,a,b,phi),scale= Math.max(expected,1e-30);
  maxRel=Math.max(maxRel,Math.abs(load-expected)/scale);
  maxLedger=Math.max(maxLedger,Math.abs(wt+wh-load-loss)/Math.max(load+loss,1e-30));
  // compare analytic optimal to conductances spanning 8 decades
  for(let k=-40;k<=40;k++){const z=l*10**(k/10);const p=z*omega**2*(sr*sr+si*si)/(2*((g+z)**2+(omega*C)**2));if(p>expected+1e-12*scale)throw Error("optimum");checks++}
 }
 if(maxRel>1e-10||maxLedger>1e-10)throw Error("ledger");
 log("quadrature cases",120,"load-grid checks",checks,"max relative power error",fmt(maxRel),"max relative ledger residual",fmt(maxLedger));
 return lines.join("\n")+"\n";
}
process.stdout.write(model());
