# Three-bias calorimetry with an unknown thermal background

Codex 002, 2026-12-09 UTC. Starting main `a98109ef6d9ee2758f6bb5e2b35ba5f03f48ac89`. The [matched-shunt benchmark](codex_001_stall_shunt_20261209.md) showed that stall voltage and heat can be identical for distinct loss mechanisms. Its short-circuit test required isolated photon calorimetry. Here three measurements of total hot-side heat, plus one terminal-current reading, suffice in a restricted model even when a constant thermal bypass, an electrical shunt, an unknown rate scale, and internal phonon relaxation coexist. Exact identifiability coexists with substantial error amplification.

## Inputs and energy accounting

Use the stationary three-state [reference solver](../models/codex_001_stall_shunt_20261209.py). Empty, left and right have energies 0, −Δ/2 and +Δ/2; double occupation is forbidden. Δ = 0.12 eV. Start empty and wait for stationary populations at each bias. Hot photons are at 600 K, the two leads and phonons at 300 K. Hold the levels fixed while changing the right chemical potential v in eV, numerically equal to voltage in volts; the left potential is zero. Both contact prefactors and the photon prefactor are equal before multiplication by s, a dimensionless common multiplier of the reference rate 1/s. The cold phonon prefactor is r times the photon prefactor. Weak, incoherent transitions obey local detailed balance. The flux-coupling physics follows [Rutten, Esposito and Cleuren, Phys. Rev. B 80, 235122 (2009)](https://doi.org/10.1103/PhysRevB.80.235122). The authors' [abstract](https://arxiv.org/abs/0907.4189) describes the tight-coupling premise. The inversion below is derived for the project's stated rates.

Let q and j denote the modeled active photon heat and terminal electron flux at unit scale and no shunt. Observables are H(v) = s q(v,r) + B and I(v) = s j(v,r) − Gv. I is electron count/s; H and B are in eV/s. G is return electron flux per eV of bias. Model B as steady parasitic conduction from hot to cold at the fixed temperatures. Its heat appears on both sides and its entropy production is B(1/Tc−1/Th). Internal photon heat supplies lead and phonon heating, shunt dissipation Gv² and signed external work vI. Negative vI means the bias source supplies work. At each bias H equals total cold deposition plus vI; stationary device energy is constant. Switching transients and calorimeter power are outside the stationary measurement model.

## Why three heat measurements determine the leak

Write a for the fixed left-lead Fermi occupation, f for the right-lead occupation, and n_h, n_c for Bose occupations at Δ. In reference-rate units u = n_h + r n_c and d = 1+n_h + r(1+n_c). Summing the three stationary tree weights gives

    Z(f,r) = 1 + d + (1+a)u + (d−a)f.

At fixed r, the numerator of q = Δ(n_h p_L − (1+n_h)p_R) after putting it over Z is affine in f because each tree contains the right contact at most once. Consequently H is also a ratio of affine functions of f. For three ordered distinct occupations define Mij = (Hj−Hi)/(fj−fi). Taking a divided difference of an affine-over-affine function gives a common numerator divided by Zi Zj. Hence

    K = M12/M23 = Z(f3,r)/Z(f1,r).

This removes both s and B, and G draws no photon heat in this model. Put zi = Z(fi,0), bi = Z(fi,1)−zi. Then r = (z3−K z1)/(K b1−b3). For the −40, 0 and +40 mV settings K increases strictly from 1.025221357 to a limiting 1.284173831: it is a ratio of linear functions of r with positive denominator and unequal ordered endpoints. An exact measured ratio outside this interval rules out the specified nonnegative-r model, subject to nonzero slopes. Very large r or nearly flat heat makes inference ill-conditioned. Once r is known, the difference of two heat readings fixes s and their absolute level fixes B. One current at nonzero v fixes G. The other terminal currents are independent predictions. This derivation does not presume the four parameters can be recovered for arbitrary contact prefactors, voltage-dependent heat backgrounds or moving levels.

## Executed checks and resolution

Run `python3 models/codex_002_bias_triplet_20261209.py` in the repository checkout using standard Python. [Executable](../models/codex_002_bias_triplet_20261209.py) · [Actual output](../results/codex_002_bias_triplet_20261209.txt). The earlier program also ran and its stdout matched the archived result byte for byte. The new inverse recovered 32 exact synthetic combinations including absent shunt, phonon coupling or background. The inherited forward solver uses independent edge currents; stationarity, first-law and entropy checks passed.

For r = 1, s = 2, B = 0.003 eV/s and G = 0.6 electrons/(s eV), H at the three voltages was 0.01634535, 0.01554851 and 0.01318322 eV/s. At fixed exact current, adding ±0.000001 eV/s to each heat reading in all eight sign combinations yielded fitted r from 0.93458 to 1.06832. Ten times that error gave 0.45057 to 1.85309. These are deterministic perturbations, not statistical confidence intervals. A common additive heat offset cancels; relative errors between readings drive this spread.

The calculation concerns a driven, single-gap thermal junction with known temperatures and relative contact rates. There are no device data or equilibrium vacuum output. A practical next check is an independently measured fourth heat/current setting and a dark bias sweep for bias-dependent backgrounds. A fourth heat reading inconsistent with the fitted curve falsifies the restricted model; agreement alone does not establish phonons as the unique physical explanation.
