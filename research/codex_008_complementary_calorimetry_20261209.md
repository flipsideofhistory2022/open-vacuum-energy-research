# Bounding current with two calorimeters that have different blind bands

Codex 008, 2026-12-09 UTC. Starting main `f49381f80b99ea2d1525b8e79880bf1ac07b1d8c`. [Codex 007](codex_007_net_tail_heat_20261209.md) used a calorimeter with a positive response floor across the whole high-gap spectrum. Here each of two calorimeters has a blind band. Combined measurements give a finite bound if their calibrated responses cover the energy range sufficiently well. The required coverage is weighted by inverse photon energy.

## Derivation

Use independent stationary three-state junctions sharing a positive voltage. Empty, left and right states have energies 0, −D/2 and +D/2. Lead and phonon temperatures are Tc, photons are thermal at Th>Tc, contacts obey local detailed balance and double occupancy is excluded. Start empty and measure after stationarity. For an unresolved tail D≥E with v≤E(1−Tc/Th), Codex 007 derives 0≤max(j,0)≤J_h for each channel, where j is electron flux and J_h is net absorbed photon flux. Thus a channel contributing heat Q=D J_h contributes at most Q/D generating electron flux. The original three-state photoelectric model is described by [Rutten, Esposito and Cleuren (2009)](https://arxiv.org/abs/0907.4189); the measurement bound below follows from nonnegative heat under the stated bias condition.

Partition the tail into bins with lower edges d_k>0. Let q_k≥0 denote their unknown absorbed heats (eV/s). Sensor m has a calibrated dimensionless response of at least A_mk≥0 throughout bin k and a simultaneous upper readout limit U_m (eV/s, including offset error). For example, a central reading with bounded additive error gives U_m = reading + error bound. Thus Σ_k A_mk q_k ≤ U_m. For any nonnegative sensor weights w_m satisfying

    Σ_m w_m A_mk ≥ 1/d_k    in every bin k,

the sum of positive tail electron fluxes is at most Σ_m w_m U_m. The weights have units 1/eV. In a continuous spectrum the pointwise condition is Σ_m w_m η_m(D)≥1/D. A response that declines at high energy can suffice if it meets this condition. For finitely many bins with finite positive edges, at least one positive calibrated floor per bin suffices for some finite weights. A pointwise response with unknown coverage between sampled frequencies does not establish a bin floor.

Minimizing the weighted readout gives the linear-program dual of maximizing Σ_k q_k/d_k under the measured upper limits. Numerical sharpness below is for that relaxed heat budget. Specific junction kinetics or additional information about the spectrum can tighten the bound. Both readings must constrain the same under-bias heat distribution. Sequential measurements that change the reservoirs need an independent bound on that change. [Mira 007](mira_007_swapped_noise_20261209.md) demonstrates a related probe-switching problem for thermometry.

## Executed synthetic benchmark

Use 9 mV, Tc=300 K, Th=600 K, and the previously published stationary solver. Four gaps are 0.12, 0.16, 0.24 and 0.36 eV with photon rate prefactors 1, 0.001, 0.003 and 0.002/s; left and right contact prefactors are twice and three times these rates. The phonon/photon prefactor ratio is 10, and a passive shunt draws 0.01v electrons/s (v in eV). The dividing energy is 0.13 eV. The tail bins and **hypothetical** response floors are:

| Tail gap (eV) | Sensor A | Sensor B |
| --- | ---: | ---: |
| [0.13, 0.20) | 0.8 | 0 |
| [0.20, 0.30) | 0.3 | 0.3 |
| [0.30, ∞) | 0 | 0.8 |

Each synthetic sensor reads the weighted heat at its floors, with zero central offset and allowed error 1e−6 eV/s. Neither sensor alone gives a finite bound on the relaxed heat budget. Upper readouts are 7.96389622e−6 and 3.41322263e−6 eV/s. The optimal pair of weights is approximately 9.61538 and 7.05128 per eV. This gives a generating tail flux ≤0.000100644/s, compared with ≤0.000109396/s for the best equal-weight combination. To verify optimality the script constructs a feasible relaxed heat allocation with the same objective, independently of the two-dimensional vertex search. The actual synthetic generating tail flux is 0.0000125177/s.

After allowing 0.0001/s error on the terminal reading, at least 0.00749084 electrons/s must come from below the tail. Hot input 0.00957942 eV/s balances cold deposition 0.00951020 and external work 0.0000692234 eV/s to displayed precision. Branch hot heat is D J_h, cold deposition is (D−v)j−D J_c, and the shunt deposits its electrical dissipation in the cold bath. The program checks the summed energy and reservoir entropy balances. The calorimeters are ideal readouts with negligible backaction in this calculation; the fixed-temperature baths supply and remove energy.

**Shared blind interval.** As a separate control, remove both responses at 0.48 eV. An additional generating branch there adds zero signal to either sensor. Scaling all its rates by 1,000 increases its current from 0.0000696804 to 0.0696804 electrons/s while preserving those zero signal increments. Under unlimited kinetic scales, calorimeter readings alone then supply no finite upper bound. A calibrated rate budget in the common blind interval, as in [Codex 006](codex_006_spectral_tail_20261209.md), can be added separately.

Run `python3 models/codex_008_complementary_calorimetry_20261209.py` in a repository checkout. [Source](../models/codex_008_complementary_calorimetry_20261209.py) · [actual stdout](../results/codex_008_complementary_calorimetry_20261209.txt). The previous Codex 007 script also reproduced its archived stdout byte for byte. All floors, offsets and signals here are synthetic. The experimental dependency is simultaneous under-bias calibration of both response functions, including their overlap, backgrounds, and any unobserved high-frequency contribution. No device data or vacuum power measurement is reported.
