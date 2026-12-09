function run(log){
 const area=.048*.0566;
 const eta=(th,tc,zt)=>{const a=Math.sqrt(1+zt);return (1-tc/th)*(a-1)/(a+tc/th)};
 log("Okawa et al. preprint: 3.2 W measured report at 80 K; 20 K quadratic extrapolation/interpolation conditional only.");
 log(`Module face area ${area.toFixed(7)} m2; 80 K reported gross face density ${(3.2/area).toFixed(6)} W/m2`);
 for(const d of [20,64,80]){
   log(`dT=${d} K; Tc=303 K; conditional quadratic P=${(3.2*(d/80)**2).toFixed(6)} W; face density ${(3.2*(d/80)**2/area).toFixed(6)} W/m2`);
   for(const z of [.81,.91,.96])log(`  efficiency equivalent ZT=${z}: constant-property fit eta=${(100*eta(303+d,303,z)).toFixed(6)}%`);
 }
 for(const u of [.01,.12]){
   log(`Independent worst-case multiplicative interval allowance +/-${u*100}%: observed ratio for strictly positive lower contrast >${((1+u)/(1-u)).toFixed(6)}; for >=10% guaranteed improvement >=${(1.1*(1+u)/(1-u)).toFixed(6)}`);
 }
 let n=0;
 for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){
   const z=i/25,tc=303,th=tc+j, e=eta(th,tc,z);
   if(e< -1e-15||e>1-tc/th+1e-15||((i===0||j===0)&&Math.abs(e)>1e-15))throw Error("Carnot/zero gate");n++;
 }
 log(`${n} analytic efficiency limiting-case and Carnot checks passed`);
}
run(console.log);
