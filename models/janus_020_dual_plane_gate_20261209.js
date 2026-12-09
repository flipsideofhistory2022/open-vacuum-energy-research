function run(){
const r=1000,rf=10,E=80e-6,eps=2e-6,errR=.001,lines=[];
function bounds(vd,vl,R){let a=[];for(const d of [vd-eps,vd+eps])for(const l of [vl-eps,vl+eps])for(const rr of [R*(1-errR),R*(1+errR)])a.push(d*l/rr);return [Math.min(...a),Math.max(...a)]}
for(const R of [680,2200]){
for(const [name,Ed,Ef] of [["junction",E,0],["wiring",0,E]]){
let I=(Ed+Ef)/(r+rf+R),vl=I*R,vd=Ed-I*r,p=I*vl,pd=I*vd,pf=I*(Ef-I*rf),b=bounds(vd,vl,R);
lines.push(`${name} R=${R} I_nA=${I*1e9} Vload_uV=${vl*1e6} Vdut_uV=${vd*1e6} Pload_pW=${p*1e12} Pdut_pW=${pd*1e12} harness_net_pW=${pf*1e12} Pdut_interval_pW=[${b[0]*1e12},${b[1]*1e12}]`);
}
}
for(const S of [40,75,1000])lines.push(`hypothetical S_uV_K=${S}, gradient_for_80uV_K=${80/S}`);
let seed=2020;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){let r=100+2000*rnd(),rf=100*rnd(),R=100+3000*rnd(),Ed=(rnd()-.5)*.001,Ef=(rnd()-.5)*.001,I=(Ed+Ef)/(r+rf+R),vd=Ed-r*I,vl=I*R,pl=I*vl,pd=I*vd,pf=I*(Ef-rf*I);
if(Math.abs(pl-pd-pf)>1e-20)throw Error("energy");
let d=vd+eps*(2*rnd()-1),l=vl+eps*(2*rnd()-1),rr=R/(1+errR*(2*rnd()-1)),b=bounds(d,l,rr);if(pd<b[0]-1e-20||pd>b[1]+1e-20)throw Error("interval");
let Ip=Ef/(r+rf+R);if(-r*Ip*Ip>0)throw Error("null");}
lines.push("10000 randomized circuit energy and signed product interval checks passed.");return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
