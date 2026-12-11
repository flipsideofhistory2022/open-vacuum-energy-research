function run(){
const cp=4000,Th=298,Tc=278,g=9.81,H=2,ep=.7,k=.2;
const B=cp*(Math.sqrt(Th)-Math.sqrt(Tc))**2, gross=k*B,pump=2*g*H/ep,net=gross-pump,Tf=Math.sqrt(Th*Tc);
let checks=0;const ck=x=>{if(!x)throw Error("check "+checks);checks++};
const rows=[];
for(const dT of [2,5,8])for(const COP of [3,5,10,20]){
const cooling=cp*dT,C=cooling/COP, directPump=g*H/ep, fbreak=(net+directPump)/C;
const fGross=gross/C;
ck(Math.abs(fbreak*C-directPump-net)<1e-9);ck(Math.abs(fGross*C-gross)<1e-9);
rows.push({dT,COP,coolingWPerKgS:cooling,avoidedWFull:C,directPump,breakEvenUsefulFraction:fbreak,grossOnlyBreakEvenFraction:fGross});
}
ck(Math.abs(cp*(Th+Tc-2*Tf)-B)<1e-8);ck(Math.abs(Math.log(Tf/Th)+Math.log(Tf/Tc))<1e-12);ck(net>0);
return {status:"PASS",checks,inputs:{cp,Th,Tc,g,H,ep,k},B,gross,pump,net,Tf,rows};
}
console.log(JSON.stringify(run(),null,2));
