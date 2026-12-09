function run(){
const cp=4180,rho=1000,ep=.7,T0=283.15,lines=[],say=s=>lines.push(s),b=(hi,lo,t)=>cp*((hi-lo)-t*Math.log1p((hi-lo)/lo)),eta=.0383;
for(const [hi,lo] of [[117,85],[85,80],[85,65],[65,45],[60,40]]){
const Q=cp*(hi-lo),B=b(hi+273.15,lo+273.15,T0),P=eta*Q,aux=100000/(rho*ep),net=P-aux;
say(`in_C=${hi} out_C=${lo} Q_J_kg=${Q.toFixed(6)} exergy_J_kg=${B.toFixed(6)} exergy_fraction=${(B/Q).toFixed(9)} illustrative_3.83pct_W_per_kg_s=${P.toFixed(6)} net_after_100kPa_W_per_kg_s=${net.toFixed(6)} max_pressure_Pa_no_other_cost=${(rho*ep*P).toFixed(6)} COP3_displaced_fraction_cap=${(3*net/Q).toFixed(9)}`);
}
say(`Kopsvatn conditional flow lower bound at 600kW reversible 117->85 C and 10 C sink: ${600000/b(390.15,358.15,T0)} kg/s; nameplate not measured flow or power`);
let seed=1818;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const t=260+60*rnd(),lo=t+1+100*rnd(),hi=lo+1+100*rnd(),q=cp*(hi-lo),ex=b(hi,lo,t),w=ex*rnd(),qc=q-w,sig=qc/t-cp*Math.log(hi/lo);if(ex<0||ex>q||sig< -1e-9||Math.abs(t*sig-(ex-w))>1e-8)throw Error("ledger");const COP=1+4*rnd(),aux=w*rnd(),f=COP*(w-aux)/q;if(Math.abs(w-aux-f*q/COP)>1e-9)throw Error("displacement");}
say("10000 randomized energy/entropy and heat-displacement identities passed.");return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
