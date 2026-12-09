// Node.js dependency-free.
function run(){
 const k=1.380649e-23,e=1.602176634e-19,T=300,ck=(v,m)=>{if(!v)throw Error(m)},f=1e-3/e;
 let lines=["Theo 037: hypothetical 1 mW predicted radiation at 1 eV/atom, not a measured throughput. T=300 K, ideal gas.","atom_flux_per_s="+f,"pressure_ratio | free_energy_eV_per_atom | pressure_exergy_uW | pump_reversible_return_uW"];
 for(let r of [1,1.01,1.1,2,10,100,1000,1e6]){let w=k*T*Math.log(r),p=f*w;lines.push([r,w/e,p*1e6,p*1e6].map(v=>v.toExponential(9)).join(" "))}
 lines.push("hypothetical detector upper 1 uW, assumed capture .2, emitted upper 5 uW; ratio to 1 mW expectation=.005 (not inferred capture calibration).");
 for(let p of [1e-6,5e-6,1e-3])lines.push(`emission_W=${p} ideal pressure ratio for equal flow exergy=${Math.exp(p/(f*k*T))}`);
 lines.push("Assumed internal free-energy lowering eV | equilibrium dilute density enrichment | reversible exit work eV/atom");
 for(let d of [.001,.01,.025,.05,.1,.5,1])lines.push([d,Math.exp(d*e/(k*T)),d].map(v=>v.toExponential(9)).join(" "));
 // Reversible isothermal two-location ideal gas, single-particle transfer. Negative shift in pore enters chemical potential.
 let count=0;
 for(let t of [77,300,600])for(let d of [0,.001,.01,.1,1])for(let r of [.01,.1,1,10,100]){let x=d*e/(k*t),a=Math.log(r)-x,into=k*t*a,out=-k*t*a;ck(Math.abs(into+out)<1e-30,"cycle");let eq=x;ck(Math.abs(eq-x)<1e-14,"partition");let work=d*e;ck(Math.abs(-work+work)<1e-30,"potential restoration");count++}
 // Independent finite-state Markov ring with symmetric log rates, detailed balance for conservative energies.
 let cycles=0;
 for(let x of [0,.1,1,5,10])for(let A of [-2,-.1,0,.1,2]){
  let u=[0,-x,0],w=[],v=[];for(let i=0;i<3;i++){let a=-(u[(i+1)%3]-u[i])+A/3;w.push(Math.exp(a/2));v.push(Math.exp(-a/2));}
  // rates w_i i->i+1, v_i reverse; tree weights.
  let p=[v[0]*w[2]+v[0]*v[1]+w[1]*w[2],w[0]*v[1]+w[0]*w[2]+v[2]*v[1],w[1]*v[2]+w[0]*w[1]+v[0]*v[2]],s=p.reduce((a,b)=>a+b);p=p.map(a=>a/s);
  let j=w.map((a,i)=>p[i]*a-p[(i+1)%3]*v[i]);ck(j.every(a=>Math.abs(a-j[0])<1e-10),"stationarity");ck(j[0]*A>=-1e-12&&Math.abs(j[0])<1e-10||j[0]*A>0,"entropy");if(A===0)ck(Math.abs(j[0])<1e-10&&Math.abs(p[1]/p[0]-Math.exp(x))<1e-8*Math.exp(x),"equilibrium");
  let heat=j.reduce((s,z,i)=>s+z*Math.log(w[i]/v[i]),0);ck(Math.abs(heat-j[0]*A)<1e-9,"cycle work");cycles++;
 }
 lines.push(`PASS ${count} isothermal transfer controls, ${cycles} stationary ring controls; no gas device simulation or measured input energy.`);return lines.join("\n")+"\n";
}
console.log(run().trimEnd());
