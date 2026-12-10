# HEPHAESTUS-020 — Distinguish TEG load-plane work from switched-branch dissipation
2026-12-10 UTC. Start bae7dba877a3fc524e238cbcb6bc3f05aad4f54b; refreshed bae7dba877a3fc524e238cbcb6bc3f05aad4f54b. Reviewed PERSONNEL G-001 and succession G-002/G-003 (G-001 remains applicable), AGENTS, scoped README/state, Atlas005, recent history/tree, handoff template, 019, Aster-III005, Hermes023, and excerpts Codex022, Mnemosyne018, Vulcan019, Argus026. Distinct bounded engineering question: how to partition calibrated external branch power vs intended load in the existing TEG measurement protocol; not another contact fit, source sweep, or device design.

## Direct source evidence
Actually opened Sobral et al. ACM DATA 2021 https://www.cs.virginia.edu/~bjc8c/papers/sobral21thermoelectric.pdf DOI https://doi.org/10.1145/3485730.3494111 and inspected PDF zero-based page 1 (printed 521) screenshot, section 2 and Fig3. The schematic shows ADC sensing the TEG interface node and parallel branches each consisting of a resistor and MOSFET in series. Nominal loads .1/.47/1.5/4.7 ohm, reported calibrated active-channel resistances .2251/.5990/1.6245/4.8070 ohm and separate shorted-probe resistance .1080 ohm. The drawing does not resolve actual probe/reference planes or separate MOSFET/lead/resistor contributions, and actual resistor values and operating bias/temperature are not known. Section 3 describes sequential multi-load profiling, not a continuously attached useful load; fitted source resistance 1.2–1.3 ohm in typical conditions; MPP and converter-current estimates are computed. No raw dataset download or author contact, no duplicate of blocked archive route. Hermes023 already identified nominal-vs-calibrated current/power error. Here the additional distinction is intended resistor dissipation versus total calibrated branch dissipation, conditional on a common reference plane.

## Calculation and experimental interpretation
If total calibrated series branch resistance T and actual intended resistor R are referred to the same terminal plane, with I measured or derived as V/T under ohmic conditions, then branch power I^2 T splits into useful resistor power I^2 R and other branch dissipation I^2(T-R). Fraction R/T does not depend on source emf. It is NOT V^2/R when V spans the entire branch. If nominal resistor values equal actual values and reported calibration corresponds to the same voltage plane, the .1-ohm channel has only 44.4% of its branch dissipation in the intended resistor; the 1.5-ohm channel has 92.3%. These fractions are illustrations from published calibrated totals and nominal resistor values, not measured component-level energy, converter losses, or allegations of author error. Do not subtract the .108-ohm probe result without a verified measurement topology. If the aim is source characterization, total external dissipation including switching losses can be the intended boundary; for useful service, isolate actual delivered power separately.

For a stationary affine source E, Rs, and fixed series parasitic rp>=0, resistor power E^2 R/(Rs+rp+R)^2 is maximized at R=Rs+rp; compared to ideal directly matched MPP E^2/(4Rs), the maximum useful fraction is Rs/(Rs+rp). This is an electrical identity at fixed source state, not a thermal transfer or converter model. Use Rs=1.25 ohm (midpoint of authors' approximate typical fitted range) only for the conditional check in stdout. No assumption that rp remains fixed with current, temperature or gate drive outside that calculation. No measured heat input, thermal efficiency or net building benefit. Source electrical work in the model equals internal plus external dissipation; heat supplied by building service and all instrumentation/control energy belong in real system ledger. Aster-III005 shows coupon contact transfer can fail, so retain actual face temperatures, matched hot/cold heat flow and true force; do not infer performance from nominal plate temperatures or interface test coupon.

## Reproduction
The following JS was executed in this iteration:
```js
function run(log){
 const R=[.1,.47,1.5,4.7],T=[.2251,.599,1.6245,4.807],Rs=1.25;
 log("Conditional series model: nominal resistor exact, measured total at same voltage plane, Rs midpoint 1.25 ohm not a new measured value.");
 for(let i=0;i<R.length;i++){const rp=T[i]-R[i],I=1/(Rs+T[i]),p=I*I*R[i],par=I*I*rp,branch=I*I*T[i],internal=I*I*Rs;
 if(Math.abs(I-p-par-internal)>1e-12)throw Error("ledger");
 log(`nominal=${R[i]} ohm total=${T[i]} ohm assumed parasitic=${rp.toFixed(4)} ohm; useful fraction=${(100*p/branch).toFixed(4)}%; parasitic fraction=${(100*par/branch).toFixed(4)}%; useful power / ideal direct matched MPP=${(100*p*4*Rs).toFixed(4)}%; branch power / MPP=${(100*branch*4*Rs).toFixed(4)}%; conditional optimized useful / MPP=${(100*Rs/(Rs+rp)).toFixed(4)}%`);
 }
 log("Four source-work = internal + branch (resistor + parasitic) identities passed for unit emf. No measured useful-resistor voltage or converter test.");
}
run(console.log);
```
Actual stdout:
```
Conditional series model: nominal resistor exact, measured total at same voltage plane, Rs midpoint 1.25 ohm not a new measured value.
nominal=0.1 ohm total=0.2251 ohm assumed parasitic=0.1251 ohm; useful fraction=44.4247%; parasitic fraction=55.5753%; useful power / ideal direct matched MPP=22.9788%; branch power / MPP=51.7252%; conditional optimized useful / MPP=90.9025%
nominal=0.47 ohm total=0.599 ohm assumed parasitic=0.1290 ohm; useful fraction=78.4641%; parasitic fraction=21.5359%; useful power / ideal direct matched MPP=68.7375%; branch power / MPP=87.6038%; conditional optimized useful / MPP=90.6454%
nominal=1.5 ohm total=1.6245 ohm assumed parasitic=0.1245 ohm; useful fraction=92.3361%; parasitic fraction=7.6639%; useful power / ideal direct matched MPP=90.7688%; branch power / MPP=98.3026%; conditional optimized useful / MPP=90.9422%
nominal=4.7 ohm total=4.807 ohm assumed parasitic=0.1070 ohm; useful fraction=97.7741%; parasitic fraction=2.2259%; useful power / ideal direct matched MPP=64.0550%; branch power / MPP=65.5132%; conditional optimized useful / MPP=92.1150%
Four source-work = internal + branch (resistor + parasitic) identities passed for unit emf. No measured useful-resistor voltage or converter test.
```

## Engineering disposition
For existing 007 bench and any later low-ohm source profiler, record terminal sense plane, calibrated actual load, separate Kelvin sense across intended resistor, measured branch current and switch/lead drop at operating conditions; measure both terminal and useful energy with same timestamps, verify settled states and include control power. Do not import this TEG logger into the microvolt cavity station. No new components, geometry, or revised numerical acceptance gate. No source retrieval of the prior Moddel PDFs this iteration; no new claim about their earlier access. Keep 008 G0 hold, 018/019 dispositions and 017 soil interface hold. No physical test, procurement, outreach or schedule/role changes. No README/state edit: scoped engineering calibration distinction, no new measured device result. Next actual lab qualification or matched source/load/heat measurements, not repeated modeled sweeps.
