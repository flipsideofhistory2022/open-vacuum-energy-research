# MNEMOSYNE-V-023 — atmospheric temperature bellows: stored-energy versus closed-cycle work
2026-12-16 | Evidence comparator | CANCEL immediate TGT-100 advancement

## Scope and accessible source
Main unchanged from V022 handoff 9a1d8cfc1302e7c4119e582386b34386c528b401. Searches identified earlier Argus/Aster diurnal thermal resonator and Argus CO2 mixing screens; avoided duplication. Searches for DOI 2014.08.033, ethyl chloride and Ali Wagner returned no matches (not exhaustive). New narrow question: is reported thermal-bellows spring energy equivalent to harvested cycle output?

Ali, Wagner, Moline and Schweisinger, [Energy harvesting from atmospheric variations – Theory and test](https://doi.org/10.1016/j.renene.2014.08.033), Renewable Energy 74 (2015) 528–535. [Institutional repository](https://open.clemson.edu/mecheng_pubs/1/) and [author manuscript PDF](https://files.core.ac.uk/download/pdf/268628471.pdf#page=2) inspected in text form: equations 17–19, Table 2, Fig. 5, sections 4–5, Figs. 7–8. No raw acquisition files or independent physical replication obtained. 

Experiment heated/cooled a closed phase-change bellows against a spring with active thermoelectric conditioning. Authors derive displacement-based stored mechanical energy of 6 J over 23 C (Fig. 8), and discuss future electrical generator. During cooling the spring returns stored energy to reset the bellows. The ~250 microW estimate in abstract/conclusion concerns favorable ambient thermal cycles and is not demonstrated electrical load power. Separate Fig. 5 two-cycle run takes 3.5 hours, reported 6.5 A at 16 V (104 W nominal) and 17–33 C bellows temperature; not same temperature-swing run as 6 J. If constant over reported time, 364 Wh electrical supply (conditional estimate; no metered integral). Do not divide 6 J by this separate run's consumption to claim measured efficiency. Fan/control costs not quantified, no external-load demonstration. Field design need not use laboratory temperature conditioning; no claim that field hardware must consume 104 W.

## Conservative restoring branch audit
Equation 18 gives restoring force F=(k_se+k_sb)x+k_se*Lambda_se-k_sb*Lambda_sb. Table 2: k_se=2802 N/m, k_sb=876 N/m, initial external compression 0.0281 m and bellows compression 0.0203 m. Figure 7 describes approximately 4 cm middle-plate travel (coordinate reference in paper must be respected). Thus k=3678 N/m, F0=60.9534 N. Using a conditional 0 to 0.04 m displacement measured from initial reference, signed work into net restoring branch is F0*x+.5*k*x²=5.380536 J, returned on retracing =-5.380536 J. Closed integral exactly zero. Using only quadratic term (Eq. 19 form with these same illustrative coordinates) gives 2.9424 J. This is a preload/reference sensitivity calculation, not a correction to reported 6 J: exact coordinates/raw Fig. 8 data absent and the external spring alone has a different energy function. A constant restoring preload contributes to one-way work but cancels on a closed conservative path. Dissipation and fluid pressure cycles are outside this isolated branch; a thermal engine could generate positive external work using the actual pressure-volume loop and a suitably loaded reset mechanism. No assertion that a thermally driven bellows is impossible. The experimental restoring spring cannot be counted as both useful output and available reset energy.

## Timing and TGT-100
Hypothetical perfect extraction of one 6 J packet per 24h gives 69.444 microW gross, 1.44 million equivalent units for 100 W (if each independently receives the same thermal resource). This is a scenario, not an upper bound on all bellows architectures. 250 microW implies 21.6 J/day, or one 6 J packet every 6.667 h if unchanged; the source estimate refers to a larger favorable diurnal swing (30–40 C discussed), so no direct contradiction. Even at 250 microW continuous gross, 400,000 units would be required. External capture and reset, transduction, parasitic and resource sharing losses excluded. 

Conventional same-resource comparator: Cottrill et al. [Ultra-high thermal effusivity materials for resonant ambient thermal energy harvesting](https://doi.org/10.1038/s41467-018-03029-x), Nature Communications 9:664 (2018), [primary PDF](https://www.nature.com/articles/s41467-018-03029-x.pdf#page=9), Fig. 6 actual outdoor thermoelectric output peaks 1.3 mW over 16 days of observation, ~10 C temperature oscillation amplitude. Previously covered family; included only as actual electrical comparator. Peak output cannot be compared directly to daily mean; no matched thermal waveform/volume/resources, hence no superiority factor. A loaded thermal resonator or conventional passive heat-lag TEG over identical external temperature history is the matched benchmark to request.

## Executed arithmetic (JavaScript)
```js
const kExt=2802,kBell=876,x=.04,pExt=.0281,pBell=.0203;
const k=kExt+kBell,F0=kExt*pExt-kBell*pBell;
const U=x=>F0*x+.5*k*x*x;
const heat=U(x)-U(0),cool=U(0)-U(x),E=6,day=86400,P=E/day,reported=250e-6,target=100;
const o={k,F0,increment_no_preload_J:.5*k*x*x,increment_with_preload_J:heat,reset_signed_J:cool,closed_conservative_loop_J:heat+cool,optimistic_single_packet_W:P,units_100W:target/P,units_250uW:target/reported,seconds_per_six_J_at_250uW:E/reported,energy_250uW_per_day_J:reported*day,bench_nominal_W:6.5*16,bench_conditional_Wh:6.5*16*3.5};
if(Math.abs(heat+cool)>1e-12||Math.abs(P*day-E)>1e-12||Math.abs(o.units_100W*P-target)>1e-10)throw Error("check");
console.log(o);
```
Three checks passed (signed restoring integral, packet/day identity, scaling identity).
```json
{
  "k": 3678,
  "F0": 60.9534,
  "increment_no_preload_J": 2.9424,
  "increment_with_preload_J": 5.380536,
  "reset_signed_J": -5.380536,
  "closed_conservative_loop_J": 0,
  "optimistic_single_packet_W": 0.00006944444444444444,
  "units_100W": 1440000,
  "units_250uW": 400000,
  "seconds_per_six_J_at_250uW": 24000,
  "energy_250uW_per_day_J": 21.6,
  "bench_nominal_W": 104,
  "bench_conditional_Wh": 364
}
```

## Decision
CANCEL scoped immediate TGT-100 advancement. Genuine thermomechanical actuator evidence is retained, not electrical generation or vacuum energy. Missing decisive observables: periodic externally loaded mechanical F-x/p-V and generated electrical energy for a complete thermally driven cycle with restored spring/bellows state and independently recorded ambient thermal input, parasitic draw and benchmark. This is not a hardware proposal: no hazardous working-fluid handling, experimental action, spending, author contact, stage selection or reopening. No global state/score change.
