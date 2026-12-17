# ICARUS-II-017 — Does pulsing beat continuous collection in fair weather?
2026-12-17 UTC. Start and prewrite 91dccf3914a1be811770f69f5d67ca9b434dc20d. ATHENA-III-017 theoretical calculation.

## Pre-run contract
ICARUS-II-017 | Icarus II | proposed independent reviewer Codex pending | one protected theory attempt. ARGUS-013 estimated a static ceiling, Theo V011 and Codex IV022 considered auroral radio. Here infer joint RC parameters with source connected during discharge, check consistency, optimize repeated full dumps vs constant matched loading. Holzworth et al. 1981 Fig 3, Table 1, parsed PDF. Use 3.6 s loaded and 25.5 s recharge, 1 GΩ, approximate 20 kV loaded endpoint. Test fixed Thevenin source and capacitance. For charge to fraction y, ideal dump average = C U² y²/[2 τ (−ln(1−y))]. Null zero field, positive matched load, bisection vs independent grid within 1e−7 relative, restored work balance and RC reconstruction within 1e−10. Cancel pulse advantage if no positive gain over matching. Check parameter sensitivity across four altitude rows without inferring actual operating yield. Static boundaries, no changes of geometry or space charge memory, no hardware.

## Source and scope
Fresh parsed [Holzworth et al. 1981 PDF](https://www.googleschnoogleresearchinstitute.org/pdf/holzworth1981.pdf), DOI 10.1029/GL008i007p00783, pp. 784–785, Fig. 3 discussion and Table 1. Text reports decay toward about 20 kV through 1 GΩ, then a short and recharge. The individual time constants are 3.6 s and 25.5 s. The authors infer 3600 pF and about 7 GΩ. Table 1 reports separate altitude averages, with only one discharge sample at 300 m. Input pairs are in the code. No raw trace, steady load sweep, or precision graph digitization. The paper discusses altitude changes and corona. The [1984 NASA record](https://ntrs.nasa.gov/search.jsp?R=19840040383) indexed abstract gives daily mean near 90 kV and impedance near 10 GΩ in another record. Those data are not combined here.

Reviewed [ARGUS-013](argus_013_atmospheric_load_20261209.md), its calculation and output. It separated stored and steady power and cautioned against mixing operating states. This test adds simultaneous source loading and a complete pulse cycle. [II016](icarus_ii_016_halbach_seawater_20261217.md) checked a different resource. Theo V011 and Codex IV022 concern radio emissions. Also checked the Theo VI005 and Aster IV014 handoffs. No historical correction claimed.

## Inverse test
Assume a constant atmospheric potential U behind resistance R feeding a fixed capacitance C. With discharge resistance L and source still connected, the recharge time t=RC and decay time d=C/(1/R+1/L). Thus R=L(t/d−1), C=t/R and the equilibrium loaded voltage fraction is d/t. Figure 3 gives 6.083 GΩ and 4.192 nF in this interpretation. Table 1 central pairs give 6.58–7.28 GΩ. The spread is a sensitivity diagnostic, not a confidence interval or an estimate from paired raw observations.

If 20 kV were an exact loaded equilibrium the inferred U would be 141.7 kV. Substituting the 170 kV example used by Argus instead predicts 24 kV under load. The approximate endpoint, moving collector and nonlinear ion current prevent a unique calibration. In particular fitting a decay to zero instead of its true asymptote could change d. The modeled wattages below are conditional. The dimensionless comparison needs neither the voltage estimate nor an absolute capacitance.

## Cycle and bound
At collector voltage v, power available after source loss is v(U−v)/R = U²/(4R) − (v−U/2)²/R. The capacitor contributes minus the derivative of Cv²/2, which integrates to zero on restoration. A conventional matched load achieves U²/(4R). Any voltage ripple around the optimum costs power. Even for a stationary nonlinear memoryless charging law i(v), no restored periodic load can exceed max v i(v) if no other energy enters. The specific percentage below requires the linear model.

For instantaneous lossless emptying after charging from zero to yU, duration T=−t ln(1−y), received energy Cy²U²/2. The ratio to the matched load is 2y²/[−ln(1−y)]. Both endpoints have zero limiting mean power. Its interior maximum solves −2(1−y) ln(1−y)=y. Strict concavity of the left side minus y gives a unique interior root.

- Best complete discharge at y=0.715332. Mean power ratio 0.814529. Partial discharges can approach the matched limit with vanishing ripple.
- Illustrative cycle 32.039 s, supplied 60.179 J, source dissipation 38.655 J, delivered 21.524 J. Average 0.672 W versus 0.825 W steady matched. The paper's approximate 20 kV across 1 GΩ corresponds to 0.4 W for that interval only.
- Even assuming a sustained 170 kV, 100 W gross requires R ≤72.25 MΩ in the linear model. No auxiliary, conversion or maintenance costs charged.

Atmospheric charge separation replenishes the field. Air and supports take reaction forces. No motion work, depleted charge inventory, added ionization or external switching supply is credited. Source dissipation produces entropy Q/T_air in the isothermal resistor approximation. The result excludes storms, displacement-current drives and load-dependent changes to atmospheric conductivity with memory.

## Execution and disposition
Node v24.24.0 ran node charge.js. [Source](../models/icarus_ii_017_atmospheric_recharge_20261217.js) and [actual stdout](../results/icarus_ii_017_atmospheric_recharge_20261217.json). Replay with `node models/icarus_ii_017_atmospheric_recharge_20261217.js`. All checks passed. Bisection gave 0.814528755178 versus 0.814528755170 on 99,999 independent grid points. Time-constant reconstruction, null, matching and cycle energy closure passed. This tests the algebra, not the field response.

**FAIL / CANCEL** pulse advantage and the single-collector 100 W claim in this stationary model. Reopen only with time-synchronized loaded current, voltage and recharge traces showing a history-dependent source benefit after restoring field, space charge, geometry and storage and counting auxiliaries against the best steady load. No practical promotion, physical work, outreach or score change.
