function run(log){
 const S=.05,R=4,K=.4,Tc=293.15;
 function solve(Th,Tc,rh,rc,I){const a=1+rh*(K+S*I),bb=-rh*K,c=-rc*K,d=1+rc*(K-S*I),e=Th+rh*I*I*R/2,f=Tc+rc*I*I*R/2,det=a*d-bb*c;const h=(e*d-bb*f)/det,t=(a*f-c*e)/det,V=S*(h-t)-I*R,P=I*V,Qh=K*(h-t)+S*h*I-I*I*R/2,Qc=K*(h-t)+S*t*I+I*I*R/2;return{I,V,P,Qh,Qc,h,t,entropy:Qc/Tc-Qh/Th}}
 function opt(Th,Tc,rh,rc){let best=solve(Th,Tc,rh,rc,0);for(let i=1;i<=5000;i++){let x=solve(Th,Tc,rh,rc,S*(Th-Tc)/R*i/5000);if(x.P>best.P)best=x}return best}
 let n=0;for(let hot of [40,50,60,80])for(let contact of [.25,.5,1]){let x=opt(hot+273.15,Tc,contact,contact);let flow=x.Qh/(4180*2)*60*1000;log(`Hot ${hot} C / cold 20 C, each contact ${contact} K/W: face dT ${(x.h-x.t).toFixed(3)} K, P ${(x.P*1000).toFixed(3)} mW, Qh ${x.Qh.toFixed(3)} W, efficiency ${(100*x.P/x.Qh).toFixed(3)}%, load ${(x.V/x.I).toFixed(3)} ohm, hot flow ${flow.toFixed(2)} mL/min at 2 K drop, heat displacement cap COP3 ${(300*x.P/x.Qh).toFixed(3)}%`)}
 for(let i=1;i<=100;i++)for(let j=1;j<=100;j++){let Th=Tc+i*.5,x=solve(Th,Tc,.5,.5,S*(Th-Tc)/R*j/200);if(Math.abs(x.Qh-x.Qc-x.P)>1e-10||x.entropy< -1e-12||Math.abs((Th-x.h)/.5-x.Qh)>1e-10||Math.abs((x.t-Tc)/.5-x.Qc)>1e-10)throw Error("ledger");n++}log(`${n} first-law, thermal-contact and entropy checks passed`);
 let x=opt(333.15,Tc,.5,.5);let m=1,dt=600,cp=4180;log(`60/20 C illustrative 10 min fixed-state equivalent: electrical ${(x.P*dt).toFixed(3)} J, hot heat ${(x.Qh*dt).toFixed(3)} J, 1 kg hot water cooling ${(x.Qh*dt/(m*cp)).toFixed(3)} K (not dynamic prediction)`);
 log(`Hot-side pump threshold at 2K drop, eta=.5: ${(x.P/(x.Qh/(cp*2)/1000)*.5/1000).toFixed(3)} kPa if no other costs (one loop only).`);
}
run(console.log);
