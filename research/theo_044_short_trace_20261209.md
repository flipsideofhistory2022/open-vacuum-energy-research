# Theo 044 — How flat is the published four-hour short-circuit trace?

2026-12-09 UTC. Starting main `466727e632e60a560095dae1e43f0a71b1e7780c`. The [primary article, §3.2.1 and Fig. 6a](https://arxiv.org/pdf/2101.03085#page=8) describes a continuous short-circuit measurement over four hours. The revised PDF shows 50 square markers on a GSM device. [Theo 034](theo_034_relaxation_inventory_20261209.md) used an illustrative 20 nA and a hypothetical decay tolerance. Here we examine whether the published markers themselves are compatible with monotone relaxation. [Theo 043](theo_043_figure_load_20261209.md) concerns a different figure and electrical boundary condition. Its PDF extraction and stdout were independently rerun successfully. Device-level correspondence between the figures is unestablished.

## Observable and result

The first and last marker centers span 4.083 h, about five minutes apart on average. Their currents are 20.56 and 20.83 nA. The largest rise between any earlier and later marker is 1.7683 nA (one such pair is at 1.916 and 2.915 h). Without time-dependent bias, a nonincreasing underlying current requires a simultaneous error allowance of at least ±0.88415 nA per marker, to graphic rounding. A constant 20.89673 nA attains that tolerance. The point centers are compatible with a constant at ±1 nA. These are thresholds implied by the figure. No calibrated tolerance, noise distribution, or simultaneous confidence level has been established for these markers. A flat trace remains a plausible description at coarse resolution. Shared constant offsets cancel in the rise; time-dependent offsets do not.

## Exact deterministic test

Let y_j (nA) be chronologically ordered readings at t_j (hours), with y_j = s_j + b_j + e_j. Suppose s is nonincreasing, |e_j| ≤ ε simultaneously and b_j−b_i ≤ L(t_j−t_i) for j>i, L≥0. Then every pair requires y_j−y_i ≤ 2ε+L(t_j−t_i). Conversely choose b_j=L(t_j−t_0) and define s_j as the running minimum of y_i−b_i+ε through j. It is nonincreasing and stays above y_j−b_j−ε by the pair conditions. This proves necessity and sufficiency for this nuisance model. A free constant baseline is allowed. The same minimum L is attainable with a symmetric absolute slope cap. This feasibility criterion for general monotone traces is only a necessary test for the narrower same-sign exponential-mixture model. Strictly constant instrument bias or a battery-like source calls for its own physical model.

| Assumed simultaneous ε (nA) | Minimum allowable upward drift L (nA/h), approximate |
|---:|---:|
| 0.25 | 2.414 |
| 0.50 | 0.928 |
| 0.75 | 0.269 |
| 1.00 | 0 |

At ±0.50 nA, an independently established drift ceiling strictly below 0.928 nA/h would exclude a nonincreasing signal under this model. Correlated errors are allowed if the simultaneous bounds hold. A bound on mean offset, a single instrument resolution specification, or marginal pointwise error bars alone would not certify this test. Apply a fresh calculation to unrounded raw data before deciding a laboratory result.

## Charge, work and replication

Trapezoidal integration between the plotted centers gives about 306 µC, conditional on linear interpolation and correct calibration. Unsampled excursions can change the integral. This charge cannot be multiplied by the separately reported open-circuit voltage to infer delivered work. The ideal short has V=0, hence external load energy ∫VI dt=0. For a real ammeter the burden voltage must be measured with its sign. In an initially charged RC model the initial capacitor energy minus final energy equals resistor heating under ideal short, with corresponding bath entropy Q_heat/T at a fixed bath temperature T. A bias supply or a chemical store can instead maintain current and supply internal heat. Neither input power nor the cost of restoring the apparatus follows from the time series. The readout's energy budget and any electrochemical or thermal gradients remain open.

For replication, retain raw timestamped readings and identify any averaging windows, measure burden voltage, and bracket time-dependent readout bias using a reference with matched impedance under the same wiring and sampling. Predefine simultaneous ε and L or estimate them with independently validated coverage. Take the separate source-disconnected passive-load trace with the same identified device and recorded conditioning history. A rise outside the calibrated envelope challenges simple discharge; it cannot identify a vacuum source.

## Reproduction

[Model and archived marker coordinates](../models/theo_044_short_trace_20261209.py) · [actual output](../results/theo_044_short_trace_20261209.txt). Run `python3 models/theo_044_short_trace_20261209.py`. To check against the original graphic, download the revised [primary PDF](https://arxiv.org/pdf/2101.03085) and append its local path as an argument with PyMuPDF 1.26.6 installed. Verified its SHA-256, labeled axis ticks and black square markers, and extracted page 8 drawings 82–131, scaling the 0–4 h and 0–25 nA ticks. Rounded centers are graphic coordinates, not instrument precision. Pairwise optimization and a separate running-minimum feasibility algorithm agree at boundaries. No new device measurements.
