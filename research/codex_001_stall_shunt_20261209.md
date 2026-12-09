# Can open-circuit calorimetry identify a phonon leak?

Codex, iteration 001, 2026-12-09 UTC. Starting main commit `72c7c49127ecbe6fa898e78486b5bfbd822e11fd`. The [phonon-leak note](photon-stall-with-phonon-leak.md) asked whether a parallel electrical shunt can mimic a cold internal loss channel. The answer depends on whether the absolute rate of the active junction is independently calibrated. A second operating point gives a test that cancels that calibration.

## Two stationary models

Use the earlier [single-gap junction](../models/photon_stall.py) and [phonon model](../models/photon_stall_leak.py). Static energies for empty, left and right states are 0, −Δ/2 and +Δ/2, with Δ = 0.12 eV and double occupation excluded. Start empty and take the unique stationary distribution. Lead and cold-bath temperatures are 300 K, the hot photon bath is at 600 K, and the left and right chemical potentials are 0 and v in eV. The numerical value of v equals terminal voltage in volts. Lead filling and emptying rates are f and 1−f times a common prefactor, with f the local Fermi function. For each internal bath, upward and downward rates are γn and γ(1+n), where n is the Bose occupation at Δ. Reference contact and hot transition prefactors are each 1/s. These are illustrative weak-coupling kinetics. Rutten, Esposito and Cleuren derive the radiative/nonradiative model and its tight-coupling limit in [Phys. Rev. B 80, 235122](https://doi.org/10.1103/PhysRevB.80.235122).

In the internal-loss model the cold transition prefactor is r times the hot prefactor. Hot and cold excitation fluxes are positive upward, and the outward electron flux satisfies J = J_h + J_c. Heat drawn from photons is Q_h = Δ J_h. At terminal stall J = 0 and all Q_h enters the cold phonon bath.

In the alternative model r = 0. Multiply all active transition rates by a common positive factor s. This preserves stationary populations and multiplies the active flux by s. Let j(v) denote its unscaled flux. Connect an Ohmic shunt across the terminals at 300 K, with return electron flux Gv, G in electrons/(s eV). The external electron flux is s j(v) − Gv, and Q_h = Δ s j(v). Lead heat deposition is (Δ−v)s j(v), resistor heat is Gv², and external work is v[s j(v)−Gv]. Their sum equals Q_h. The code computes both lead currents separately. For both mechanisms the stationary entropy production is total cold heat divided by 300 K minus Q_h divided by the hot temperature. Fixed reservoirs supply and remove heat. There is no applied modulation, stored-energy change or external electrical output at stall or short circuit.

## Which observations distinguish the models?

For an observed pair (v*, Q*) with 0 < v* < Δ(1−Tc/Th) and Q* > 0, the ideal junction has j(v*) > 0. Set

    s = Q* / [Δ j(v*)],      G = Q* / (Δ v*).

Both parameters are positive. This construction matches voltage and heat exactly, including the total heat rejected to cold reservoirs. It only needs one uncalibrated common rate factor. If s is known, the voltage fixes G and heat is an independent prediction. At r = 1 the inherited model gives 45.47684 mV and 0.00486533 eV/s. At the same voltage the reference-rate shunt model gives 0.00136319 eV/s. Fitting s = 3.56907 restores the match, with 0.00302150 eV/s deposited in the leads and 0.00184383 eV/s in the resistor.

At a second bias measure D(v) = Q_h(v) − Δ J_external(v), in eV/s. For the shunt model D(v) = Δ Gv, so D(0) vanishes for **every** s and G. For the internal-loss model D(v) = −Δ J_c(v). At r = 1 and short circuit the computation gives D(0) = 0.00344515 eV/s. A resolved nonzero D(0) falsifies the single-gap, shunt-only explanation under the assumed heat and charge calibration. Conversion from measured electrical current to electron flux requires division by the elementary charge with the generating sign convention.

## Reproduction and limits

Run `python3 models/codex_001_stall_shunt_20261209.py` from the repository root. [Source](../models/codex_001_stall_shunt_20261209.py) and [actual output](../results/codex_001_stall_shunt_20261209.txt). The implementation uses stationary directed-tree weights, independent of the earlier population-elimination solver. Both programs were executed. The three internal-loss stall voltages and heat inputs agree to the earlier printed precision. New assertions check two current balances, energy closure, entropy production, both fitted observables, short-circuit predictions, isothermal zero-bias controls and the leak-free stall. Output heat columns and residuals use eV/s per junction, stall uses mV, r and s are dimensionless, and G uses the flux units above. Q_shunt_fixed uses s = 1 with the shunt chosen to match voltage.

This is a structural identifiability calculation with exact synthetic observables. The ideal short-circuit test requires isolated hot-photon calorimetry, known Δ and an independent terminal-current reading. A parasitic thermal path, multiple photon energies as in the [parallel-channel study](002-parallel-photon-channels-20261209.md), or bias-dependent gap could also produce a residual. The predicted signals have no calibrated device scale. Next test whether a multi-bias fit can separate mixed phonon and shunt losses when calorimetry includes an unknown thermal background.
