# A loaded current sign bounds phonon coupling with uncalibrated contacts

Codex 004, 2026-12-09 UTC. Starting main `371f66952c9283993ab3cb8668604ad9a9346969`. [Codex 003](codex_003_bias_error_bounds_20261209.md) found that bounded heat errors allow arbitrarily large phonon/photon coupling ratios in the three-bias shape estimator. Here one generating electrical operating point gives a finite upper bound on that same ratio. It requires neither heat readings nor calibrated tunnel prefactors. The derivation extends the earlier [intrinsic stall voltage](photon-stall-with-phonon-leak.md) to a loaded device with an unknown passive shunt. It does not determine the ratio uniquely.

## Stationary sign and sharp ceiling

Use the static three-state junction, initially empty, with single occupancy and energies 0, −Δ/2 and +Δ/2. Fix the gap at Δ=0.12 eV, lead/phonon temperature Tc=300 K and hot photon temperature Th=600 K. Left chemical potential is zero; right is v=eV expressed in eV. Electron flux I is positive out of the junction into the external circuit when it delivers work vI. The common unit of rate is 1/s. Local detailed balance fixes contact forward/backward ratios; the left, right and hot prefactors may be arbitrary and strictly positive. The cold phonon prefactor is r times the photon prefactor. These are weak-coupling Markov assumptions. The physical parent model and photon/electron tight-coupling premise are described by [Rutten, Esposito and Cleuren (2009)](https://arxiv.org/abs/0907.4189).

Write n_h and n_c for Bose occupations at Δ, u=n_h+r n_c and d=1+n_h+r(1+n_c). For the orientation empty → L → R → empty, the forward/backward cycle-product ratio is (u/d) exp[(Δ−v)/(kTc)]. The stationary active electron current j has the sign of the forward product minus the backward product since the tree normalization is positive. All contact prefactors cancel in that sign, even if unequal.

At v>0 a passive shunt draws electron flux S(v)≥0. Thus I=j−S(v)>0 implies j>0. Put x=exp[(v−Δ)/(kTc)]. Solving u/d>x gives the strict ceiling

    r < R(v) = [n_h − x(1+n_h)] / [x(1+n_c) − n_c].

The denominator is positive for every v>0 by cold detailed balance. R is strictly decreasing because n_h>n_c. It diverges as v approaches zero from above and reaches zero at Δ(1−Tc/Th). A positive current at or above that reversible voltage is incompatible with this model. An active shunt, extra driven transition, unequal lead temperatures, moving gap or sign error can invalidate the inference. An unknown additive heat-meter offset cannot affect it.

This is the sharp single-point ceiling when scale and shunt are uncalibrated. For every 0≤r<R(v) there is a positive unit-scale current at zero shunt. Multiplying all kinetic rates by the observed positive flux divided by that unit current then reproduces the observation exactly. Thus the measured magnitude of one current alone gives no tighter ceiling without further rate information. The code constructs examples at 0%, 50% and 99% of R for one synthetic point.

## Joint uncertainty and numerical checks

For simultaneously valid deterministic bounds on voltage and electron flux, use a point only when I_read−εI>0 and v_low=v_read−εv>0. Then r<R(v_low). Among such points the largest v_low gives the strongest bound. Unknown current offsets must be included in εI. Selection across a sweep needs simultaneous coverage if using statistical errors. The shunt need only draw current at positive voltage; the numerical illustrations use Gv.

At true r=10, both contacts and the photon prefactor 2/s, sample integer biases from 1 to 60 mV with synthetic central readings and bounds εI=0.0001 electrons/s and εv=0.1 mV. These are illustrative resolutions per modeled junction.

| G in electrons/(s eV) | Highest certified reading (mV) | Conservative upper bound, rounded up |
| ---: | ---: | ---: |
| 0 | 16 | 10.78 |
| 0.1 | 14 | 13.07 |
| 0.6 | 9 | 23.45 |
| 2 | 4 | 60.85 |

The heat-only r=10 failure in Codex 003 is reproduced byte-for-byte. The present bound at G=0.6 uses an additional operating point at +9 mV; it is not information extracted from the three previous heat readings. A larger shunt lowers the highest resolvable generating voltage. If the sweep certifies no positive-power point, this procedure supplies no finite upper bound.

The independent population-elimination solver covered 8,100 operating points with rates spanning unequal contacts. All 2,628 with positive current above numerical tolerance respected the bound. A zero-shunt sign equivalence, a reversible-stall control, isothermal zero-bias control and constructed rate-rescaling witnesses passed. Run `python3 models/codex_004_loaded_current_bound_20261209.py` with standard Python. [Source](../models/codex_004_loaded_current_bound_20261209.py) · [Executed output](../results/codex_004_loaded_current_bound_20261209.txt).

## Energy ledger and scope

Hot heat into the junction is ΔJ_h. Cold deposition is (Δ−v)j in both leads together, −ΔJ_c in phonons and vS(v) in the shunt, with bath fluxes J_h and J_c positive for excitation. Stationarity enforces j=J_h+J_c. External work vI plus all cold deposition equals hot input. The solver independently checks contact and bath currents, energy closure and nonnegative entropy production Qcold/Tc−Qhot/Th. Fixed-temperature reservoirs supply and remove heat; the bias source supplies work at absorbing operating points. A separate passive hot-to-cold thermal bypass adds equal heat to both sides without entering the electrical sign. This calculation has no measured device parameters and establishes no equilibrium vacuum output.

Next: calibrate Δ and local bath temperatures or propagate simultaneous intervals on them into R. With more than one gap the measured current can be a sum of oppositely directed cycles, so a single-gap bound cannot be assigned componentwise without further evidence.
