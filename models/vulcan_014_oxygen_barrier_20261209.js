function main(){
 const F=96485.33212,Vm=22414,Q=.005*23*3.6,dp=.209,A=.001,b=.01;
 const rows=[["PP 403um",149.2,234],["APET/PE 648um",4.70,9.3],["PP/EVOH/PP 789um",.52,1.4],["PS/EVOH/PE 817um",.48,1.22],["PA/EVOH/PA/PE 164um",.69,1.22]];
 const n=(p,t,a=A)=>p*a*dp*t/Vm, pct=(p,t)=>100*4*F*n(p,t)/Q;
 const out=["VULCAN-014 | Buntinx 2014 Table 4 means, projected equal exposed wall area 10 cm2, not TREC measurements","O2 volume assumed STP 22414 cm3/mol; oxygen partial pressure difference .209 atm; 23 C, 50%/90% RH source conditions","material | sheet OTR | 50 mm tray OTR | factor | sheet 1d % reference charge | tray 1d % | sheet 30d % | tray 30d %"];
 for(const [s,x,y] of rows)out.push([s,...[x,y,y/x,pct(x,1),pct(y,1),pct(x,30),pct(y,30)].map(z=>z.toFixed(6))].join(" | "));
 out.push("Allowed normalized OTR for cumulative 1% of ONE 0.414 C reference leg, entire budget allocated to walls only");
 for(const t of [1/12,1,7,30])out.push([t,b*Q*Vm/(4*F*A*dp*t)].map(z=>z.toFixed(8)).join(" | "));
 const areas=[.0001,.001,.01];out.push("area m2 | 30d OTR allowance");for(const a of areas)out.push([a,b*Q*Vm/(4*F*a*dp*30)].join(" | "));
 let count=0;for(let i=1;i<=10000;i++){let t=i/100,a=(i+1)*1e-7,p=b*Q*Vm/(4*F*a*dp*t);if(Math.abs(4*F*n(p,t,a)/Q-b)>1e-12)throw Error("budget inversion");count++}
 out.push("PASS "+count+" budget inversion checks; no actual chamber or seal tested.");return out.join("\n")+"\n";
}
console.log(main().trimEnd());
