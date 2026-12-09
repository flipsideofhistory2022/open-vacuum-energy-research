function main(){
 const d=.05,L=100,rho=7.134,M=65.38,F=96485.33212,purity=.999,R=900,V=.31,Ppk=.000477;
 const area=Math.PI*d*L,mass=rho*Math.PI*(d/2)**2*L*purity,Qmax=2*F*mass/M,I=V/R,P=V*I,Ipk=Math.sqrt(Ppk/R),Vpk=Ipk*R;
 const fmt=x=>x.toFixed(6),z=Q=>Q*M/(2*F),T=12*3600;
 const lines=["ASTER-III-003: published Cu-Zn geometry and electrical summaries; calculated conditional charge inventory, no new measurement.",
 `lateral area cm2 ${fmt(area)}; reported 1.57 cm2; ratio ${fmt(area/1.57)}; corrected peak density mW/cm2 ${fmt(Ppk*1000/area)}`,
 `peak 477uW at 900ohm requires V=${fmt(Vpk)} V I=${fmt(Ipk*1000)} mA; separate prose 0.45V implies ${fmt(.45**2/R*1e6)} uW`,
 `12h nominal 0.31V: I=${fmt(I*1000)} mA P=${fmt(P*1e6)} uW E=${fmt(P*T)} J; +/-5% voltage => power range ${fmt((V*.95)**2/R*1e6)} to ${fmt((V*1.05)**2/R*1e6)} uW`,
 `nominal pure zinc inventory ${fmt(mass)} g; theoretical 2e charge ${fmt(Qmax)} C ${fmt(Qmax/3600)} Ah`,
 `all-zinc ideal lifetime at peak current ${fmt(Qmax/Ipk/86400)} d; at stability current ${fmt(Qmax/I/86400)} d`,
 `12h load charge ${fmt(I*T)} C; Zn equivalent ${fmt(z(I*T)*1000)} mg; fraction of inventory ${fmt(100*z(I*T)/mass)} %`,
 `ideal terminal energy at fixed 0.31V ${fmt(Qmax*V/3600)} Wh; at inferred peak voltage ${fmt(Qmax*Vpk/3600)} Wh; NOT measured capacity`,
 `after 365d at fixed stability current Zn equivalent ${fmt(z(I*365*86400))} g; if only initial zinc and no regeneration, minimum non-initial-Zn fraction of cumulative charge ${fmt(Math.max(0,1-Qmax/(I*365*86400)))}`,
 `nominal .1F store from 3.3 to 3.0 or 2.9 V: ${fmt(.5*.1*(3.3**2-3**2)*1000)} to ${fmt(.5*.1*(3.3**2-2.9**2)*1000)} mJ net storage depletion, NOT event energy.`
 ];
 let n=0;const ck=(a,b)=>{if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error("identity");n++};
 ck(area,Math.PI*.0005*1*1e4);ck(Vpk**2/R,Ppk);ck(P,I**2*R);ck(z(Qmax),mass);ck(Qmax/I/86400*I*86400,Qmax);ck(z(I*T)/mass,I*T/Qmax);
 lines.push(`PASS ${n} unit, electrical and charge inventory identities.`);return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
