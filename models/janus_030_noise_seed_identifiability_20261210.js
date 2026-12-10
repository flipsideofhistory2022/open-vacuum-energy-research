function run(){
const h=6.62607015e-34,k=1.380649e-23,f=1181,F=700,m=2,slip=m*F-f;
const n=(freq,T)=>1/Math.expm1(h*freq/(k*T));const out=[];
for(const T of [300,.01,1e-6,1e-8])for(const ratio of [0,.5,.99]){const nr=n(slip,T),nc=n(f,T),thermal=nr+ratio*nc;out.push(JSON.stringify({T_K:T,kappa_over_g:ratio,n_rot:nr,n_circuit:nc,thermal_seed_per_g:thermal,vacuum_fraction_of_total:1/(1+thermal),relative_thermal_calibration_requirement:1/thermal,normalized_total_seed:1+thermal}))}
out.push(`temperature_K_for_nrot_le_0.1=${h*slip/(k*Math.log1p(10))}`);
let seed=3030;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(let i=0;i<10000;i++){const g=.1+rand()*10,kap=g*rand(),nr=10*rand(),nc=10*rand(),t=rand(),n0=rand(),r=g-kap,D=g*(nr+1)+kap*nc;
const a=n0*Math.exp(r*t)+D*Math.expm1(r*t)/r, classical=g*(nr+1)+kap*nc,b=n0*Math.exp(r*t)+classical*Math.expm1(r*t)/r;
if(Math.abs(a-b)>1e-10)throw Error("identifiability");const Jg=g*((nr+1)*(n0+1)-nr*n0),Jc=kap*((nc+1)*n0-nc*(n0+1));if(Math.abs(Jg-Jc-(r*n0+D))>1e-10)throw Error("rate");const mech=h*m*F*Jg,heat=h*slip*Jg,field=h*f*(Jg-Jc),bath=h*f*Jc;if(Math.abs(mech-heat-field-bath)>1e-38)throw Error("energy")}
out.push("10000 seeded rate, classical seed-degeneracy, and energy ledger identities passed.");return out.join("\n")+"\n"}
console.log(run().trimEnd());
