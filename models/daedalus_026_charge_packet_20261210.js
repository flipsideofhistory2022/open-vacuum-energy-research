/* DAEDALUS-026: node models/daedalus_026_charge_packet_20261210.js */
function run(){
const out=[],log=(...a)=>out.push(a.join(" ")),f=x=>x.toPrecision(9),Cs=47e-6,Cd=47e-6,L=.0022,Vs=200,Vd=0,c=.9,d=.9,b=.9;
function stage(Cs,Cd,L,Vs,Vd,R,q,c,d,b,aux=0){
 const Ce=Cs*Cd/(Cs+Cd),D=Vs-Vd,a=R/(2*L),w0=1/Math.sqrt(L*Ce),w=Math.sqrt(w0*w0-a*a),tp=Math.PI/w;
 const charge=t=>Ce*D*(1-Math.exp(-a*t)*(Math.cos(w*t)+a/w*Math.sin(w*t))),cur=t=>D/(L*w)*Math.exp(-a*t)*Math.sin(w*t);
 const qmax=Ce*D*(1+Math.exp(-a*tp));if(q>qmax*(1+1e-13))return{qmax,reachable:false};
 let low=0,hi=tp;for(let i=0;i<64;i++){let t=(low+hi)/2;if(charge(t)<q)low=t;else hi=t;}
 let t=(low+hi)/2,I=cur(t),Ws=Vs*q-q*q/(2*Cs),Wi=Vd*q+q*q/(2*Cd),EL=L*I*I/2,loss=Ws-Wi-EL,base=d*Ws-Wi/c,net=b*EL-aux;
 let integ=0;const n=1024;for(let i=0;i<=n;i++){let I=cur(t*i/n);integ+=(i===0||i===n?1:i%2?4:2)*R*I*I*t/(3*n);}
 return {reachable:true,qmax,t,I,Ws,Wi,EL,loss,base,net,gain:net-base,err:Math.abs(loss-integ)};
}
log("illustrative_constant_C_F",Cs,"inductance_H",L,"initial_source_V",Vs,"charge_eff",c,"discharge_eff",d,"flyback_eff",b,"critical_R_ohm",f(2*Math.sqrt(L/(Cs*Cd/(Cs+Cd)))));
for(let v of [60,100,140,180])for(let R of [0,.1,.5,1,2,5,10]){
 let z=stage(Cs,Cd,L,Vs,Vd,R,Cd*v,c,d,b);
 if(!z.reachable){log("target_V",v,"R",R,"unreachable_max_V",f(z.qmax/Cd));continue;}
 log("target_V",v,"R",R,"time_us",f(z.t*1e6),"commutation_A",f(z.I),"loss_mJ",f(z.loss*1000),"bus_baseline_mJ",f(z.base*1000),"split_bus_mJ",f(z.net*1000),"gain_mJ",f(z.gain*1000),"quadrature_residual_J",f(z.err));
}
for(let v of [60,100,140,180]){
 let lo=0,hi=2*Math.sqrt(L/(Cs*Cd/(Cs+Cd)))*.999;
 for(let i=0;i<64;i++){let mid=(lo+hi)/2,z=stage(Cs,Cd,L,Vs,Vd,mid,Cd*v,c,d,b);if(z.reachable&&z.gain>=0)lo=mid;else hi=mid;}
 log("target_V",v,"max_R_for_better_than_bus_ohm",f(lo),"zero_R_max_aux_mJ",f(stage(Cs,Cd,L,Vs,Vd,0,Cd*v,c,d,b).gain*1000));
}
let seed=77,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),err=0,count=0;
for(let i=0;i<10000;i++){let Cs=1e-6+100e-6*rand(),Cd=1e-6+100e-6*rand(),L=.0001+.005*rand(),D=10+200*rand(),Vd=10*rand(),Ce=Cs*Cd/(Cs+Cd),R=2*Math.sqrt(L/Ce)*.8*rand(),q=Ce*D*rand(),z=stage(Cs,Cd,L,Vd+D,Vd,R,q,.5+.5*rand(),.5+.5*rand(),.5+.5*rand());if(!z.reachable||z.loss< -1e-9||z.EL<0||z.err>1e-8)throw Error("ledger");err=Math.max(err,z.err);count++;}
log("random_ledger_checks",count,"max_quadrature_residual_J",f(err));return out.join("\n")+"\n";
}
process.stdout.write(run());
