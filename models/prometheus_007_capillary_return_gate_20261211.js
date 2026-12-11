"use strict";
function run(){
const g=9.81,rho=1000,mu=.001,sigma=.072,phi=.5,latent=2.45e6,Th=298,Tc=278,H=800,d=.05,Lmem=.001,eta=.2*(1-Tc/Th),D=rho*g*H;
function optimum(L,dp){const rad=sigma/dp,flux=phi*sigma*sigma/(8*mu*L*dp);return {radius_m:rad,stall_radius_m:2*rad,liquid_flux_m_s:flux,latent_heat_flux_W_m2:flux*rho*latent};}
const long=optimum(H,D),rows=[];
for(const P of [1,100,1000]){const Qh=P/eta,Qc=Qh-P,mdot=Qc/latent,q=mdot/rho,Re=4*rho*q/(Math.PI*mu*d),dp=128*mu*H*q/(Math.PI*d**4),split=optimum(Lmem,D+dp);if(Re>2300)throw Error("laminar");rows.push({gross_electric_W:P,Qh_W:Qh,Qc_W:Qc,liquid_kg_s:mdot,return_Re:Re,return_dp_Pa:dp,full_wick_area_m2:Qc/long.latent_heat_flux_W_m2,local_membrane_area_m2:Qc/split.latent_heat_flux_W_m2,local_membrane_radius_nm:split.radius_m*1e9,ideal_liquid_static_lift_W:mdot*g*H});}
let checks=0;for(let j=1;j<=199;j++){const rad=2*sigma/D*j/200,q=phi*rad**2*(2*sigma/rad-D)/(8*mu*H);if(q>long.liquid_flux_m_s*(1+1e-12)||q<0)throw Error("optimum");checks++;}
return {status:"optimistic restricted hydraulic model; not engineering or measured output",assumptions:{g,rho,mu,sigma,phi,latent,Th,Tc,H,d,Lmem,eta},hydrostatic_Pa:D,full_length_wick:long,rows,checks};
}
console.log(JSON.stringify(run(),null,2));
