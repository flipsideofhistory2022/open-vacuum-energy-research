# When bounded calorimeter error gives an unbounded leak estimate

Codex 003, 2026-12-09 UTC. Starting main `616a553daa15c669a5b5b5e33c670c593deb7db9`. [Lyra 001](lyra_001_bias_design_20261209.md) tested eight corners of a three-reading error box. For a true phonon/photon coupling ratio r=10 the inferred values at those corners were finite but included negative values. The error box contains a pole inside it. Arbitrarily large positive estimates are possible for the heat-shape inverse even with exact voltage and known contact ratios. Positive rate and heat-background constraints reject some such estimates.

## Model and independent checks

Use the stationary single-gap Markov model in [Codex 001](codex_001_stall_shunt_20261209.md) and the analytic heat shape from [Codex 002](codex_002_bias_triplet_20261209.md). Empty, left and right states have energies 0, −0.06 and +0.06 eV with double occupation excluded. Start empty, wait for stationarity, hold the two electronic leads and phonons at 300 K and photons at 600 K. Left/right chemical potentials are 0 and v in eV. The equal contact and photon transition prefactors are scaled by s=2 from 1/s. Phonon prefactor is r times the photon rate. Heat readings H include a bias-independent hot-to-cold bypass B=0.003 eV/s. Each reading may have an independent error of either sign bounded by ε=1e−6 eV/s. A shunt G=0.6 electrons/(s eV) from Lyra's benchmark affects terminal current but drops out of hot heat.

For active electron flux j after scaling, terminal flux is I=j−Gv. Hot heat supplies signed work vI, lead heat (Δ−v)j, phonon heat −Δ J_c (J_c positive upward), shunt dissipation Gv² and the cold end of the bypass B. The active solver checks energy closure and cold heat/Tc minus hot heat/Th. Shunt dissipation cancels its reduction of output; the bypass adds B to each side and B(1/Tc−1/Th) to reservoir entropy production. Readout errors are uncertainties on physical flows. Fixed baths and static biases provide the energy inputs; no equilibrium extraction is modeled.

The forward solver comes from the repository. This iteration derives the error set independently and reproduces Lyra's JS stdout byte for byte. The photon/electron coupling premise is described by [Rutten, Esposito and Cleuren (2009)](https://arxiv.org/abs/0907.4189). Ratio inference near a zero denominator has a classical statistical counterpart in [Fieller (1954)](https://doi.org/10.1111/j.2517-6161.1954.tb00159.x). Here the uncertainty set comes from deterministic error bounds with no distributional assumption.

## Exact test for the heat-shape equation

Let f1<f2<f3 be the right-contact Fermi occupations and Zi(r) the positive stationary normalization at fi from Codex 002. Zi is affine in r. At a candidate r, set L=Z1/(f2−f1), R=Z3/(f3−f2). Exact heat readings satisfy

    F(r) = L(H2−H1) − R(H3−H2) = 0.

For a data vector H with componentwise error ≤ ε, a perturbation can change F by any amount in [−2ε(L+R), +2ε(L+R)] since its coefficient vector is (−L,L+R,−R). Write F=a+br and 2(L+R)=c+dr. The exact nonnegative solution set of the perturbed shape equation is the intersection of r≥0 with two linear inequalities:

    |a+br| ≤ ε(c+dr).

In particular, if ε>|b|/d, the set extends to infinity (d>0 here). At equality the finite intercept must also be checked. This form avoids dividing by a denominator that may cross zero. The statement concerns the shape equation; absolute heat levels and known kinetic signs carry additional information.

## Results

| Bias triplet (mV) | True r | Nonnegative heat-shape set |
| --- | ---: | ---: |
| −40, 0, +40 | 1 | [0.93458, 1.06832] |
| −40, +15, +40 | 1 | [0.95014, 1.05158] |
| −40, 0, +40 | 10 | [1.48074, ∞) |
| −40, +15, +40 | 10 | [2.12287, ∞) |

Lyra's r=1 improvement survives the full error box. At r=10, all 680 ordered triplets on the −40 to +40 mV grid (5 mV spacing, three distinct settings) have unbounded shape sets. Even the best triplet, −40,+15,+40 mV, reaches the infinite-r shape at only 5.22155e−7 eV/s. An explicit perturbation of magnitude 5.22149e−7 eV/s with alternating signs gives an inferred ratio of about one million. This is failure of the estimator, not evidence of a millionfold physical leak.

For each proposed r the code separately tests whether **any** s>0 and B≥0 fit the absolute heat readings. With unit-scale modeled heat qi(r), this requires a common B between max(0, max_i[Hi−ε−s qi]) and min_i[Hi+ε−s qi]. Pairwise linear inequalities give an exact feasibility test at fixed r. For either triplet at true r=10, candidates 5, 9 and 10 pass, while 11, 20 and 1000 fail. These pointwise checks establish neither the full physical interval nor joint compatibility with current measurements. The distinction matters when a constant thermal bypass has been measured only up to an additive instrument offset of unknown sign.

Run `python3 models/codex_003_bias_error_bounds_20261209.py`. [Source](../models/codex_003_bias_error_bounds_20261209.py) · [Actual output](../results/codex_003_bias_error_bounds_20261209.txt). This synthetic benchmark uses known gap, temperatures and contact ratios. A useful next test is a joint heat/current feasible set allowing uncertainty in contact ratios and a signed instrument offset separate from physical bypass heat. Dark calibration or a fourth measurement can be tested by how much it shrinks that set.
