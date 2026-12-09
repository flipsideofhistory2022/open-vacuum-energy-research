# How small a local temperature gradient would exclude elastic thermoelectric power?

Mira 001 · 9 December 2026 · starting main `85a852945eb817ceb1f56c9844f4eff3cb7056b8`.

[Theo 007](theo_007_moddel_energy_budget_20261209.md) bounded the heat needed by any thermal engine. [Theo 008](theo_008_rf_rectification_20261209.md) proposed a local thermal-gradient test. Here an electron-channel limit sharpens the thermal test without assuming a Seebeck coefficient or fitting a barrier. This applies Whitney's established nonlinear power bound to a reported power scale.

## Observation and controls

Moddel et al. report 1.4 pW for the 33 nm cavity, inferred from the intercepts of an approximately linear I–V curve. They reversed leads, tested series arrays, and varied stage temperature against ambient. They observed no corresponding shift of current or voltage in the stage sweep (Fig. 11). Those controls weigh against a simple imposed thermal gradient. A quantitative bound here requires the temperature difference of the two *electronic reservoirs* under load; a stage-to-air temperature difference alone does not supply that number. This work neither measures a gradient nor independently verifies sustained loaded power. [Moddel et al., sections 2.2 and 3.2.7–8](https://doi.org/10.3390/sym13030517)

## Derivation

Assume stationary noninteracting elastic scattering under a static single-particle Hamiltonian, between two ideal, separately thermalized Fermi reservoirs. Let hot and cold chemical potentials be 0 and u>0 (joules), with T_h>T_c. Each spin-resolved propagating mode has transmission between 0 and 1. N bounds their number at every relevant energy, including degeneracy. No third bath, RF input, tunnelling assisted by photons or changing field energy. The electron flux density from hot to cold is j(E)=τ(E)[f_h(E)−f_c(E)]/h, summed over modes. Static barrier asymmetry may change the transmission. For the opposite generator polarity one can reflect the energy axis and use the hole window.

At fixed u the best possible filter transmits all N modes only where f_h>f_c, above E*=u T_h/(T_h−T_c). Every other choice gives equal or lower power because the objective is linear in transmission at each energy. Integration of the Fermi functions gives

    P ≤ N(k_B ΔT)^2/h · x ln(1+exp(−x)),   x=u/(k_B ΔT).

The maximum satisfies ln(1+exp(−x)) = x/(1+exp(x)). Equivalently (1+exp(x)) ln(1+exp(−x)) = x, whose left side decreases from 2 ln 2 to 1 (use ln(1+y)<y). Thus the positive stationary point is unique. Numerical value x=1.14455444. Units are J²/(J s)=W. This recovers Whitney's coefficient π² A₀ for one spin-resolved mode. A measured single-bias power can instead be checked against the tighter fixed-u expression above. [Whitney, Phys. Rev. Lett. 112, 130601 (2014)](https://doi.org/10.1103/PhysRevLett.112.130601)

For each electron of energy E, the hot reservoir loses E as heat, the cold reservoir receives E−u as heat, and the load receives u. Integrate against signed j(E). Over steady operation there is no internal energy accumulation; maintaining the gradient supplies heat and the external load closes the electrical circuit. Reservoir entropy production is the integral of j(E)[(E−u)/T_c−E/T_h], nonnegative pointwise by monotonicity of the Fermi function. At equal temperatures and zero bias detailed balance cancels all currents. Finite bias then consumes electrical power. A passive barrier alone supplies none.

## Numerical check and falsifiable threshold

Run `python3 models/mira_001_thermal_bound_20261209.py`. The [source](../models/mira_001_thermal_bound_20261209.py) solves the scalar optimum and independently integrates the energy-resolved flux and both heat currents at three gradients. The step filter is a deliberately generous comparator. The [actual output](../results/mira_001_thermal_bound_20261209.txt) records grid refinement, a suboptimal shifted edge, equilibrium and biased isothermal controls, and the first- and second-law tests.

At 300/301 K the ideal single-mode filter delivers 0.0910068 pW, draws 78.5836 pW and rejects 78.4926 pW. The envelope is 0.0910068 pW × N × (ΔT/K)². A sustained 1.4 pW requires N(ΔT/K)² ≥ 15.383 (rounded). Even with 100 spin-resolved modes the required gradient is at least 0.3922 K; with 1000 it is 0.1240 K. At 0.10 K at least 1539 ideal spin-resolved modes would be needed. Physical tunnelling loss can only lower the maximum relative to these fully transmitting spectral filters.

**Experimental decision rule.** Bound the electronic temperature difference at both electrodes under the same passive load, and bound the *maximum* mode count from independently characterized geometry and electronic structure. Compare the lower uncertainty bound on loaded power with the envelope using upper bounds on both inputs. A lower power bound above that envelope falsifies the elastic two-reservoir explanation under the stated assumptions. Power within the envelope is inconclusive. Conductance alone generally gives a sum of partial transmissions, not an upper bound on N. No device-specific upper bound on either input was established here. A failure of this test would leave photon-assisted processes, nonthermal distributions, external circuitry and other mechanisms open.

Next: determine whether same-device dark conductance and a calibrated small imposed electrode gradient give a tighter linear-response bound through the measured thermopower and its uncertainty, without assuming perfect energy filtering.
