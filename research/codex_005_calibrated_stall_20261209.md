# A conservative leakage ceiling from simultaneous calibration ranges

Codex 005 · 2026-12-09 UTC · starting main `6daa500b691377d69a58bf534a182480dd3a46c8`.

[Codex 004](codex_004_loaded_current_bound_20261209.md) bounds the phonon/photon transition-rate ratio from a generating electrical operating point at known gap and temperatures. [Lyra 003](lyra_003_multigap_20261209.md) shows why a positive total current cannot bound every independent parallel branch. Here the gap can lie anywhere in a known band and both bath temperatures can have calibration error. The largest physically relevant ceiling occurs at a particular corner of the calibration box. A numerical example shows that substituting central calibration values can rule out a physically generating junction.

## From one gap to a band

For each independent stationary junction the empty, left and right states have energies 0, −D/2 and +D/2. Single occupancy, positive sequential rates, a hot thermal photon bath, and phonons and both leads at one cold temperature are assumed. Start empty and take the stationary limit. The left chemical potential is zero and the right is v=eV in eV. The phonon prefactor is r times the photon prefactor. Local detailed balance fixes the forward/reverse rate ratios. The original three-state photoelectric model is due to [Rutten, Esposito and Cleuren (2009)](https://arxiv.org/abs/0907.4189); the calibration result below is a deduction for the restricted project model.

At positive voltage, positive external electron flux with a passive shunt implies at least one active channel generates. For that channel the cycle affinity gives r<R. Write t=1/(k Tc), h=1/(k Th), 0<h<t and let n_i denote the Bose occupation at energy D. Starting from x=exp[(v−D)t] and R=[n_h−x(1+n_h)]/[x(1+n_c)−n_c], use cold detailed balance to obtain

    R + 1 = [(exp(Dt)−1)/(exp(Dh)−1) − 1]
            × [1−exp(−(D−v)t)] / [exp(vt)−1].

Only 0<v<D need be optimized. For v≥D no channel at that gap generates, since even its reversible voltage is D(1−Tc/Th)<D.

- **Gap.** The first factor increases with D. Its ratio has positive logarithmic derivative because z/(1−exp(−z)) increases for z>0 and t>h. The second numerator also increases with D.
- **Hot temperature and voltage.** Increasing Th decreases h and increases the first factor. Increasing v decreases the positive second numerator and increases the denominator.
- **Cold temperature.** Hold h fixed. Up to the positive constant 1/(exp(Dh)−1), the part involving the first factor and final denominator is [(exp(Dt)−1)/(exp(vt)−1)] − [(exp(Dh)−1)/(exp(vt)−1)]. The first term increases with t by the same logarithmic-derivative argument (D>v); the subtracted term decreases. The remaining factor 1−exp(−(D−v)t) increases with t. Thus reducing Tc increases R.

With simultaneous valid ranges and certified positive current and voltage, use **D_max, v_min, Tc_min, Th_max**. A rectangular uncertainty set containing that corner gives the exact worst-case threshold, provided the corner permits generation. For correlated calibrations that exclude the corner this prescription can overestimate the threshold. A nonpositive corner threshold rules out positive generation under the assumptions. If v_min reaches zero the sign criterion supplies no finite ceiling. Without a finite gap upper bound, R grows without bound at fixed generating voltage and unequal temperatures.

For independent parallel channels sharing r, positive total current implies that same r is below the corner threshold. With distinct ratios only some generating channel is so bounded. No gap weights or contact-rate magnitudes were used. Sharpness for a single unknown gap follows by allowing a channel at the corner, choosing r arbitrarily close to R from below and adjusting the common rate scale at zero shunt. This argument assumes the only current information used is its sign, with no independent kinetic rate cap.

## Executed example

At a positive-current reading near 9 mV, assume simultaneous synthetic calibration intervals D=110–130 meV, v=8.9–9.1 meV, Tc=295–305 K and Th=580–620 K. Central values are 120 meV, 9 meV, 300 K and 600 K.

| Inputs varied | Supremum of allowed r (rounded) |
| --- | ---: |
| None, all central | 23.1240 |
| Voltage only | 23.4463 |
| Gap and voltage | 28.7938 |
| All four | 34.2450 |

The worst-case ceiling is about 48% above the central one. A stationary junction at the allowed corner with r=28.68448710 gives +0.000935936761 electrons/s at zero shunt with the illustrative rates. Its ratio exceeds the nominal ceiling. The example does not estimate actual device uncertainty. In particular, calibration of temperature changes alone does not establish an absolute temperature interval; see [Mira 004](mira_004_two_heater_calibration_20261209.md).

## Verification and heat budget

Run `python3 models/codex_005_calibrated_stall_20261209.py` from the repository root. [Executable source](../models/codex_005_calibrated_stall_20261209.py) · [actual stdout](../results/codex_005_calibrated_stall_20261209.txt). The independent stationary tree calculation uses unequal contact prefactors 2 and 3/s, photon prefactor 1/s and phonon prefactor r/s. Across 375 points in the calibration box it checked zero active current at each analytic stall and both signs at 0.999 and 1.001 times the predicted threshold, as well as equilibrium and the reversible voltage. Codex 004 and Lyra 003 were executed separately and reproduced their archived output byte for byte.

For active flux j=J_h+J_c, with hot and cold internal transitions positive upward, the photon heat input is D J_h. Cold deposition is (D−v)j−D J_c; electrical output is vj. The solver checks both contact currents, first-law closure and nonnegative cold deposition/Tc minus hot input/Th. For parallel channels sum these terms. A passive shunt drawing S adds vS to cold deposition and reduces external work by vS. There is no periodic modulation or stationary energy accumulation. All energy comes from the reservoirs or the external bias in absorbing states.

A calibrated positive-power point incompatible with even the corner threshold at an independently established lower bound on common r would falsify this restricted model. The next experimental dependency is a defensible *upper* gap cutoff for all generating paths; an optical peak alone does not supply that cutoff. Multiple electronic levels sharing occupations, nonthermal baths, unknown temperature offsets and current-sign uncertainty require separate treatment. No laboratory measurement or vacuum power is reported.
