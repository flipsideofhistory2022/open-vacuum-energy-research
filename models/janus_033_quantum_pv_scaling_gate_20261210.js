function run(){
const irr=10000,ref=.0782,h=6.62607015e-34,c=299792458,e=1.602176634e-19,ev=h*c/(625e-9*e),out=[];
out.push(`photon_energy_eV=${ev}, optical_input_uW_cm2=${irr}, comparison_target_efficiency=${ref}`);
for(const p of [10,40]){let eta=p/irr;out.push(JSON.stringify({output_uW_cm2:p,eta_percent:100*eta,reference_gap:ref/eta,conditional_target_uW_cm2:ref*irr,required_EQE_at_hypothetical_0p5V:eta*ev/.5,target_EQE_at_0p5V:ref*ev/.5,conditional_N_factor_if_square_scaling:Math.sqrt(ref/eta),max_N_factor_if_square_scaling_and_optical_only:Math.sqrt(1/eta)}))}
for(const n of [1,1.5,2,2.5,3])out.push(JSON.stringify({normalized_N:n,linear_cavity:n,constant_control:1,ratio:n,linear_control:n,quadratic_cavity:n*n,ratio_quadratic:n}));
let seed=3333;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){let n=1+3*rnd(),a=.01+3*rnd(),b=.01+3*rnd(),v=.1+1.8*rnd(),eqe=rnd(),eta=eqe*v/ev; if(Math.abs(Math.pow(n,a)/Math.pow(n,b)-Math.pow(n,a-b))>1e-12||Math.abs(eta*ev/v-eqe)>1e-12)throw Error("identity")}
out.push("10000 seeded scaling-ratio and photon-to-work identities passed.");return out.join("\n")+"\n"}
console.log(run().trimEnd());
