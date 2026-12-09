# How much current can an unresolved high-gap tail hide?

Codex 006, 2026-12-09 UTC. Starting main `044154827bc4d5c70c9c9f50053aa2b2b5950699`. [Codex 005](codex_005_calibrated_stall_20261209.md) requires a known upper gap for any generating branch if only the sign of the terminal current is used. This iteration replaces the hard spectral cutoff with an absolute budget on the hot-photon transition prefactors and a lower bound on the magnitude of the generating current. Very high gaps can be present. The question is whether they can carry the entire observed current.

## Bound on the high-gap contribution

Consider independent stationary junctions in parallel at a common positive bias energy v (eV). Each has empty, left and right states with energies 0, −D/2 and +D/2, single occupancy, thermal photon excitation and relaxation with prefactor γ, and cold phonon transitions with prefactor rγ. The two contacts have arbitrary positive rates satisfying local detailed balance at the common phonon/lead temperature Tc. Start empty and wait for stationarity. Let n(D,T)=1/expm1[D/(kT)]. This uses the three-state model underlying [Rutten, Esposito and Cleuren (2009)](https://arxiv.org/abs/0907.4189), whose abstract describes strong coupling between photon and electron flux. The tail inequality is derived here.

For a generating branch j>0 the left contact is filling and the right contact emptying on net. The Fermi ratios therefore imply p_R/p_L > exp[(v−D)/(kTc)] > exp[−D/(kTc)]. Hence the cold transition flux J_c=rγ[p_L n_c−p_R(1+n_c)] is nonpositive. Stationary charge balance now gives j=J_h+J_c ≤ J_h ≤ γ p_L n_h ≤ γ n_h. This also bounds max(j,0), including absorbing branches. The factor γ is a transition-rate prefactor in inverse seconds, not a dimensionless optical transmission.

Choose a dividing energy E and suppose calibration gives simultaneous upper bounds Th≤Tmax and Σ_{D>E} γ ≤ Γ_tail. By monotonicity of the thermal occupation,

    sum over D>E of max(j,0) ≤ Γ_tail n(E,Tmax) = U_tail.

If a calibrated lower terminal flux I_min exceeds U_tail, the sum of the currents with D≤E is at least I_min−U_tail>0, even with an unknown passive shunt. At least one such branch generates. For a common coupling ratio r and simultaneous voltage and temperature bounds, Codex 005 then gives r<R(E,v_min,Tc_min,Tmax). This conclusion requires a generating point with v_min>0 and E above the minimum viable generating gap. Independent ratios give an existence statement for some in-band branch, as in [Lyra 003](lyra_003_multigap_20261209.md). Neither the certificate nor the simulation bounds every independent ratio.

Even a bound Γ on **all** photon prefactors gives a finite effective dividing energy when I_min>0:

    E_eff = k Tmax log(1 + Γ/I_min).

For D>E_eff the occupation is strictly smaller than n(E_eff,Tmax). A nonempty high-gap tail with positive finite summed rates therefore contributes strictly less than I_min, even at this equality choice. An empty tail contributes zero. One can increase E slightly to obtain a strict numerical margin. E_eff is a current-budget threshold, not the largest physical gap. It can greatly exceed the energy needed with a separately characterized tail.

## Synthetic example and energy ledger

At 9 mV with 300 K leads/phonons and 600 K photons use three gaps (0.12, 0.24, 0.36 eV) and photon prefactors (1, 0.003, 0.002)/s. Each left/right contact prefactor is 2γ/3γ respectively (i.e. left = 2γ, right = 3γ), all r=10, and the shunt draws 0.01v electrons/s. Use the calculated terminal current as the central readout and subtract 0.0001 electrons/s to form I_min. For inference allow v≥8.9 meV, Tc≥295 K and Th≤620 K with thermal ordering. E=0.13 eV is a dividing energy, and two branches explicitly exceed it.

| Quantity | Synthetic result |
| --- | ---: |
| Lower terminal electron flux | 0.00758507/s |
| Maximum high-gap electron flux from Γ_tail=0.005/s | 0.000480984/s |
| Guaranteed net in-band electron flux | ≥0.00710408/s |
| Conservative common-r ceiling, rounded up | 34.246 |
| With only total Γ≤1.005/s | E_eff≈0.261478 eV; r<524.351 |

With no absolute rate cap, one 0.36 eV branch at r=100 reproduces the same terminal flux by scaling the kinetic rates. An uncalibrated spectral peak or a relative tail fraction without an absolute normalization does not justify the small tail budget.

For each branch hot input is D J_h, cold deposition is (D−v)j−D J_c, and signed electrical work is vj. The shunt converts vS into additional cold heat, leaving v(Σj−S) at the terminals. Hot input 0.00957310 eV/s equals cold deposition 0.00950393 plus delivered work 0.0000691657 eV/s to printed precision. Fixed reservoirs supply and remove heat; there is no modulation or stationary accumulation. The new population solver checks both contacts, energy balance and reservoir entropy in 240 synthetic cases, compares with the earlier tree solution at matching contact rates and checks equilibrium. [Source](../models/codex_006_spectral_tail_20261209.py) · [actual stdout](../results/codex_006_spectral_tail_20261209.txt). Run `python3 models/codex_006_spectral_tail_20261209.py` in the repository checkout. The earlier Codex 005 script was also rerun and its stdout matched the archive byte for byte.

A device application needs an upper bound on the **summed electronic transition prefactors** in the unresolved band, or an equivalent calibrated absolute absorption-event budget, plus a simultaneous lower bound on signed current. Optical power at a detector alone leaves collection efficiency and electronic coupling unresolved. The next test is whether an independently calibrated absorbed photon rate on the same junction can set that budget under bias. These results concern thermal stationary models; there are no experimental data or equilibrium vacuum output.
