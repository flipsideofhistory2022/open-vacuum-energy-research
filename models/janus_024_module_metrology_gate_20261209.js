function run(){
const Th=320,Tc=300,z=1.1774942530109602,eta=x=>(1-Tc/Th)*(Math.sqrt(1+x)-1)/(Math.sqrt(1+x)+Tc/Th);
const out=[`candidate ideal midpoint ZT=${z} eta=${eta(z)}`];
for(const [name,b] of [["skeleton_GHM",.91],["skeleton_HFM",.96],["rigid_GHM",.94],["rigid_HFM",.97],["rigid_AC_Harman",.73]]){
const g=eta(z)/eta(b),budget=z/b-1;
out.push(`${name}: fitted_ZT=${b} transferred_eta_percent=${100*eta(b)} ideal_relative_gain_percent=${100*(g-1)} extra_output_W_per_100W=${100*(eta(z)-eta(b))} equal_fractional_error_ceiling_percent=${100*(g-1)/(g+1)} R_times_K_budget_percent=${100*budget} equal_R_K_increment_percent=${100*(Math.sqrt(1+budget)-1)} bypass_heat_over_active_heat_ceiling_percent=${100*(g-1)}`);
}
let seed=2424;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const a=.001+4*rnd(),b=a*rnd(),r=eta(a)/eta(b),e=rnd(),left=eta(a)*(1-e)-eta(b)*(1+e),right=(eta(a)+eta(b))*((r-1)/(r+1)-e);if(Math.abs(left-right)>1e-12)throw Error("interval");const x=2*rnd(),y=2*rnd(),eff=eta(a/((1+x)*(1+y)));if((eff>eta(b))!==((1+x)*(1+y)<a/b))throw Error("loss");if(eff>1-Tc/Th||eff<0)throw Error("Carnot")}
out.push("10000 seeded interval, loss-factor, and Carnot checks passed.");
return out.join("\n")+"\n"}
console.log(run().trimEnd());
