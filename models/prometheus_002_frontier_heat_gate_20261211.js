"use strict";
function screen(Q,TinC,ToutC,sinkC,etaX,aux,COP){
 const Ti=TinC+273.15,To=ToutC+273.15,T0=sinkC+273.15;
 if(!(Q>=0&&Ti>To&&To>=T0&&T0>0&&etaX>=0&&etaX<=1&&aux>=0&&COP>0))throw Error("domain");
 const B=Q*(1-T0*Math.log(Ti/To)/(Ti-To));
 const top=Q*(1-T0/Ti), gross=etaX*B, net=gross-aux;
 const threshold=COP*net/Q;
 return {Q_MW:Q,Tin_C:TinC,Tout_C:ToutC,sink_C:sinkC,reversible_finite_stream_MW:B,isothermal_hot_inlet_ceiling_MW:top,assumed_exergy_fraction:etaX,gross_MW:gross,aux_MW:aux,net_MW:net,heating_COP:COP,heat_displacement_break_even_fraction:threshold,maximum_displaced_heat_MW:COP*net};
}
function run(){
 const out=[5,10,15].map(Q=>screen(Q,45,30,25,.4,.05,4));
 const sensitivity=[10,20,25,30].map(t=>screen(10,45,30,t,.4,.05,4));
 for(let i=0;i<101;i++){const v=screen(10,45,30,10+i*.2,.4,.05,4);if(!(v.reversible_finite_stream_MW>=0&&v.reversible_finite_stream_MW<=v.isothermal_hot_inlet_ceiling_MW&&v.gross_MW<=v.reversible_finite_stream_MW))throw Error("bound");}
 return {status:"conditional scenarios; no workbook acquired or annual time-series analyzed",cases:out,sink_sensitivity:sensitivity,checks:"101 finite-stream and isothermal bound checks passed"};
}
console.log(JSON.stringify(run(),null,2));
