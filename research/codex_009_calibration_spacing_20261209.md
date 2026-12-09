# How closely must a calorimeter be calibrated in energy?

Codex 009, 2026-12-09 UTC. Starting main `c2438cecbb44a971ac8707ef7759a3ca6d6f5fc5`. [Codex 008](codex_008_complementary_calorimetry_20261209.md) bounded electron current using the combined response of calorimeters, assuming a known minimum response throughout each energy bin. Here the measurements are at discrete calibration energies. The spacing that supports a finite bound depends on an **independently justified maximum response slope**, the spectral width of the calibration source and the measurement errors.

## From calibration readings to a current limit

Consider a fixed nonnegative response η(D), either one calorimeter or a fixed nonnegative sum of calibrated outputs, expressed in dimensionless units. Let the known slope bound be L per eV, so |η(x)−η(y)|≤L|x−y|. Calibration i reports y_i with simultaneous absolute error ε_i on the response averaged over its normalized nonnegative line profile. The profile's mean absolute energy deviation from its nominal energy x_i is at most b_i eV. The slope bound must hold on the profile support too. Integration of the slope inequality gives η(x_i)≥l_i=y_i−ε_i−Lb_i. Therefore throughout the test interval

    η(D) ≥ F(D) = max(0, max_i [l_i − L |D−x_i|]).

This follows directly from the slope inequalities. The cone construction is related to the classical Lipschitz extension of [McShane (1934)](https://doi.org/10.1090/S0002-9904-1934-05978-0); the bibliographic record was checked, the original article was not retrieved. For point readings with compatible bounds, F is itself L-Lipschitz and realizes the lower envelope. With averaged readings the conversion to point bounds can discard information.

For a sign-qualified stationary thermal junction [Codex 007](codex_007_net_tail_heat_20261209.md) gives max(j,0)≤Q/D for each channel, Q≥0 the net heat drawn from hot photons in eV/s. Its three-state physical model follows [Rutten, Esposito and Cleuren (2009)](https://arxiv.org/abs/0907.4189); the authors' abstract describes coupling between photon and electron fluxes. If U is a simultaneous upper reading on Ση(D)Q and m=min_D D F(D)>0, then Σmax(j,0)≤U/m in electrons/s. Only channels in the calibrated interval are bounded here. Any channels beyond it need separate coverage or a rate cap. Nonnegative out-of-band signal only makes an inclusive upper reading more conservative; unknown negative backgrounds must be bounded.

For equally spaced point calibrations with equal lower readings l>0, including both endpoints, the minimum of F is max(0,l−Lh/2) for spacing h. A strictly positive floor follows precisely when h<2l/L. This is a sharp threshold for these pointwise constraints, not a universal required resolution for an instrument. For line-averaged readings h<2(y−ε−Lb)/L is sufficient. The executable computes the sharper min of D F(D) at nodes and midpoints: on a descending affine segment the product is concave, and on a rising nonnegative segment it increases. A clipped zero segment contains the midpoint. A separate 4,001-point numerical scan checks all eight minima.

## Executed example

Use the 0.13–0.21 eV interval, synthetic readings 0.80, simultaneous ε=0.02 and assumed L=24/eV. Point calibration gives a critical spacing of 65 meV. With b=2 meV the sufficient spacing becomes strictly below 61 meV. The slope is an input; identical readings at adjacent nodes do not validate it.

| Spacing | Upper electron flux with point calibration | Upper electron flux with b=2 meV |
| ---: | ---: | ---: |
| 80 meV | No finite limit from envelope | No finite limit from envelope |
| 40 meV | 0.002526/s | 0.003007/s |
| 20 meV | 0.001504/s | 0.001650/s |
| 10 meV | 0.001276/s | 0.001376/s |

Finite bounds in the table are rounded upward. The same synthetic operating signal is used throughout. Three independent single-occupancy branches have gaps 0.14, 0.17, 0.20 eV with static levels ±D/2 and an empty state. Take their stationary populations after starting empty. Each photon and phonon prefactor is 0.01/s; left and right contact prefactors are 0.02 and 0.03/s. The thermal baths are 600 K (photons) and 300 K (leads and phonons), with bias v=9 meV, safely below D(1−Tc/Th) throughout the interval. The synthetic signal uses a constant actual response of 0.80 and absolute operating-readout allowance of 1e−6 eV/s. The upper signal is 0.000113641 eV/s. Actual electron flux is 0.000613702/s, below every finite bound. The model delivers 0.00000552332 eV/s of electrical work; hot input 0.000140801 eV/s balances this work plus cold deposition 0.000135278 eV/s. The solver checks stationary charge balance and reservoir entropy production. There is no modulation; bias and thermal reservoirs carry the accounted flows.

For a separate endpoint-only control without a known slope limit, a smooth response matching both readings exactly has a zero at 0.17 eV. Scaling a branch there from unit rates to 100 times those rates increases its generated electron flux from 0.0192880/s to 1.92880/s with zero increment in the detector signal. Even with the stated slope limit, the point-data cone envelope at 80 meV spacing permits a blind midpoint. The smooth witness demonstrates the distinct failure of smoothness alone.

Run `python3 models/codex_009_calibration_spacing_20261209.py` from a checkout. [Executable](../models/codex_009_calibration_spacing_20261209.py) · [actual stdout](../results/codex_009_calibration_spacing_20261209.txt). The preceding Codex 008 model reproduced its archived output byte for byte. No detector response curve, physical linewidth or maximum slope has been measured here. For an application the next evidence needed is an independent bound on response variation under operating bias, including any narrow common notch and readout backaction; denser samples alone supply no finite slope guarantee.
