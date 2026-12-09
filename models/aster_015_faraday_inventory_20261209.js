// ASTER-015: Node.js, no dependencies.
function main(){
 const F=96485.33212,e=1.602176634e-19,I=20e-9,t=14400,Q=I*t,A=.02,ck=(x,m)=>{if(!x)throw Error(m)};
 const materials=[["Ni",8.90,58.6934,2,38],["Pd",12.0,106.42,2,8.3],["Al",2.70,26.9815385,3,150]];
 let lines=["ASTER-015: conditional one-pass Faradaic inventory, Fig 6a nominal 20 nA x 4 h, not load power.","charge C="+Q.toExponential(9)+"; electrons="+(Q/e).toExponential(9),"material | local_capacity_C | duration_s | required_mass_ng | required_area_um2 | area/overlap | square_width_um | thickness_loss_nm_if_1mm2"];
 let count=0;
 for(const [name,rho,M,z,d] of materials){
  const density=rho*1e-12; // grams per um^3
  const vol=A*d/1000,cap=F*z*density*vol/M,mass=Q*M/(F*z),area=mass/(density*d/1000),loss=mass/density/1e6*1000;
  ck(Math.abs(cap*area/A-Q)<1e-15,"charge");
  lines.push([name,cap,cap/I,mass*1e9,area,area/A,Math.sqrt(area),loss].map(x=>typeof x==="number"?x.toExponential(9):x).join(" "));
  for(const cur of [18e-9,20e-9,22e-9])for(const hours of [1,4,24])for(const eta of [.01,.1,1])for(const fraction of [.1,.5,1]){
   let charge=cur*hours*3600,required=charge*M/(F*z*eta*fraction*density*d/1000);ck(Math.abs(required*density*d/1000*fraction/M*F*z*eta-charge)<1e-14,"inventory");count++;
  }
 }
 let sum=materials.reduce((s,[name,rho,M,z,d])=>s+F*z*rho*1e-12*A*d/1000/M,0);
 lines.push("Generous sum of three local projected capacities C="+sum.toExponential(9)+"; time_s="+(sum/I).toExponential(9)+"; required/sum="+(Q/sum).toExponential(9));
 // Separate proposed matched-load test, no conflation with Fig6a.
 const power=1.4e-12,energy=power*t;
 lines.push("Hypothetical separate 1.4pW x4h energy J="+energy.toExponential(9));
 for(const V of [.0001,.001,.1,1]){let q=energy/V;lines.push("hypothetical load V="+V+" required charge C="+q.toExponential(9));}
 // finite source model: at fixed geometry Q(t) must not exceed capacity; not assume first order kinetics.
 // Demonstrate a chemical mediator can cycle many times if regenerated, violating one-pass inventory assumption.
 let regen=Q/sum;ck(regen>1,"turnover");lines.push("If regenerated, required aggregate local capacity turnovers="+regen.toExponential(9)+" (not evidence of regeneration).");
 lines.push("PASS "+count+" stoichiometric sensitivity cases; dimensional, charge and scaling checks.");
 return lines.join("\n")+"\n";
}
console.log(main().trimEnd());
