function run(){
const T0=300,s={Q:[2500],T:[933],W:187,A:268},m={Q:[1000,2500],T:[747,963],W:317,A:432};
const sum=a=>a.reduce((v,x)=>v+x,0),ex=z=>sum(z.Q.map((q,i)=>q*(1-T0/z.T[i]))),out=[];
for(const [name,z] of [["single",s],["two",m]]){
 const q=sum(z.Q),b=ex(z),qr=q-z.W,sigma=qr/T0-sum(z.Q.map((v,i)=>v/z.T[i]));
 out.push(`${name}: Q_W=${q} P_W=${z.W} gross_eff=${(z.W/q).toFixed(9)} wall_exergy_proxy_W=${b.toFixed(9)} proxy_exergy_eff=${(z.W/b).toFixed(9)} acoustic_to_electric=${(z.W/z.A).toFixed(9)} conditional_rejected_heat_W=${qr} conditional_entropy_W_K=${sigma.toFixed(9)}`);
}
const dQ=sum(m.Q)-sum(s.Q),dW=m.W-s.W,matchQ=s.W/sum(s.Q)*sum(m.Q),matchB=s.W/ex(s)*ex(m);
out.push(`gross_power_gain=${(dW/s.W).toFixed(9)} heat_input_gain=${(dQ/sum(s.Q)).toFixed(9)} incremental_output_W=${dW} extra_heat_W=${dQ}`);
out.push(`linear_heat_matched_single_W=${matchQ.toFixed(9)} residual_W=${(m.W-matchQ).toFixed(9)} linear_exergy_matched_single_W=${matchB.toFixed(9)} residual_W=${(m.W-matchB).toFixed(9)}`);
for(const p of [0,25,50,100,130])out.push(`additional_aux_W=${p} allowed_alternative_conversion_fraction=${((dW-p)/dQ).toFixed(9)}`);
for(const DT of [5,10,20])out.push(`two_stage_all_rejection_via_water_at_${DT}_K_kg_s=${((sum(m.Q)-m.W)/(4180*DT)).toFixed(9)}`);
let seed=17;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<1000;i++){const q1=1+1e4*rand(),q2=1+1e4*rand(),t1=301+1000*rand(),t2=301+1000*rand(),b=q1*(1-T0/t1)+q2*(1-T0/t2),w=b*rand(),qc=q1+q2-w,sig=qc/T0-q1/t1-q2/t2;if(sig< -1e-10||Math.abs(T0*sig-(b-w))>1e-9)throw Error("ledger");}
out.push("1000 conditional two-reservoir entropy/exergy identities passed.");return out.join("\n")+"\n";
}
console.log(run().trimEnd());
