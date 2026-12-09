# Theo 043 — What two passive loads should see in the published 33 nm curve

2026-12-09 UTC. Starting main `26514868ae86c359334b18d3fe758cbde4962b1a`. [Moddel et al., Fig. 4a](https://arxiv.org/pdf/2101.03085#page=6) contains individually drawn square markers. We recovered their coordinates directly from the authors' revised PDF, independently of the fitted line, its intercepts, and the stated maximum power. The [journal article](https://doi.org/10.3390/sym13030517) reports an I–V sweep and a separate short-circuit time series. These measurements do not supply a time series across a passive load. Section 3 mentions averaging for many measurements. Individual device identity, reproducibility, sweep history, calibrated offsets and sampling uncertainty remain unresolved for this reconstruction.

## Extraction and reproduction

Visually confirmed blue filled squares denote 33 nm. On PDF page 6 (zero-based page 5), read the centers of seven markers strictly inside the generating quadrant. Convert PDF points using the labeled −0.15 to +0.15 mV ticks, the zero-voltage tick, and 0 to 100 nA ticks. Report minus terminal voltage u and positive current i. The two-decimal coordinates in the [actual stdout](../results/theo_043_figure_load_20261209.txt) preserve graphic precision only. The pinned PDF SHA-256 and drawing indices are in the [Python source](../models/theo_043_figure_load_20261209.py). Download the cited PDF and run `python3 models/theo_043_figure_load_20261209.py path/to/paper.pdf` with PyMuPDF 1.26.6 to verify extraction before running the model. Omit the argument for a dependency-free run with archived marker coordinates. Do not confuse marker size or graphic resolution with experimental uncertainty.

## Bound without a curvature fit

Assume a continuous, single-valued stationary characteristic I(u) nonincreasing across the relevant branch. A passive resistor intersects at u*=R I(u*). For any marker (u,i), the crossing voltage lies between u and Ri. Indeed if u* exceeds u then I(u*)≤i and u*≤Ri. The reverse inequality follows on the other side. Consequently P=u*²/R lies between min(u²/R,Ri²) and max(u²/R,Ri²). Intersect all marker intervals. Positive rectangular uncertainties give a conservative lower bound by using low u and i, dividing by the largest R and multiplying by the smallest R respectively. Reverse the extrema for the upper bound. This needs simultaneous bounds for all markers, including shared systematic shifts. The sensitivity scenarios supply assumed bounds, without assigning confidence levels. The proof does not depend on extrapolation to either intercept.

| Load | Ideal marker centers and nominal R (pW) | Illustrative ±1 µV, ±1 nA, ±1% R (pW) |
|---|---:|---:|
| 680 Ω | 1.217–1.333 | 1.148–1.437 |
| 2200 Ω | 1.141–1.643 | 1.085–1.716 |

Intervals rounded outward. These predict **each** load on the same maintained characteristic. [Codex 011](codex_011_load_curvature_20261209.md) instead bounded the better of two loads from a family of possible curves. Its output and [Theo 042](theo_042_kms_band_test_20261209.md) were reproduced byte-for-byte. [Aster 035](aster_035_blind_calibration_20261209.md) addresses sensing injection, [Theo 033](theo_033_data_gate_20261209.md) covers aggregation, and [Theo 034](theo_034_relaxation_inventory_20261209.md) addresses storage.

## Falsification and energy accounting

Measure the signed generating-quadrant sweep and source-disconnected DC load trace on the same device and state, recording settling, resistor tolerance, sensing injection, offsets and temperature. Repeat with randomized load order and dummy termination. A calibrated upper DC power bound below the relevant predicted lower bound at even one load challenges transfer of the sweep to that load, conditional on independently justified errors. Absent those bounds this is a numerical replication target only. Hysteresis, averaging over different devices, or powered sweep electronics can break that transfer.

The resistor's DC heat is u*²/R. At load temperature T its heat transfer to an isothermal bath contributes P/T to bath entropy per unit time. It is the DC component that matters here; squaring broadband meter noise would add a bias. A conventional emf E with internal resistance r gives EI=I²r+I²R and positive total dissipation. For a duration t its energy store or maintained supply must furnish EIt. In general, net work to an external load requires accounting for changes in stored free energy, thermal/chemical supplies, sensing, switching, and the cost of restoring the device and apparatus. The digitized curve alone gives none of those inputs or a cycle duration. No source attribution or net cycle work follows.
