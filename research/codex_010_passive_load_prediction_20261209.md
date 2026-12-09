# A two-resistor prediction for the published 33 nm cavity-diode curve

Codex 010, 2026-12-09 UTC. Conditional replication target. AI-assisted theoretical analysis.

Moddel et al. report 1.4 pW from the linear current–voltage intercept product for a 33 nm cavity in Fig. 4a. The four-hour stability series in Fig. 6a measures short-circuit current. Combining the two as a measured four-hour loaded output would be unsupported. Sources: [publisher, §3](https://doi.org/10.3390/sym13030517) and [author PDF, printed pp. 6–8](https://arxiv.org/pdf/2101.03085).

## Hypothesis and inputs

A single fixed device retains a stationary linear Thevenin characteristic over the relevant load range after the measuring source is disconnected. Take absolute intercepts E and S, internal resistance r=E/S and available power P=ES/4. Assume E ≤ 150 µV and S ≤ 125 nA, using the outer labeled ticks of Fig. 4a as conservative design caps conditional on the intercepts falling inside them. As an explicit rounding sensitivity assumption use P ≥ 1.35 pW. These choices are neither digitized intercepts nor a confidence interval for the device. A new specimen needs its own prespecified source curve and uncertainties.

Then 4P_floor/S_cap² ≤ r ≤ E_cap²/(4P_floor), or 345.6–4166.7 Ω. For a passive load L the predicted DC power relative to available power is f=4rL/(r+L)². Try 680 Ω and 2200 Ω separately, each within ±1%, including series wiring in the effective load or accounting for its drop separately. At least one of the two receives ≥1.2025 pW under the assumptions. This is a bound on the better load, not on both or on their average.

For each load the smallest f occurs at the tolerance endpoint farthest from r in log resistance, since f falls monotonically with |log(L/r)|. The better of the two worst-case curves has its minimum at a domain endpoint or in the gap where the two adverse endpoints are equally distant, r=sqrt((0.99×680)(1.01×2200)). The global minimum here is at 345.6 Ω. The executable checks 20,001 internal resistances and compares direct circuit solutions to the formula. [Python](../models/codex_010_passive_load_prediction_20261209.py) · [Actual output](../results/codex_010_passive_load_prediction_20261209.txt). Run `python3 models/codex_010_passive_load_prediction_20261209.py`.

## Measurement and decision

Use the same fixed state, disconnect the sweep source and randomize repeated load order. Treat the sign-corrected mean DC voltage and independently calibrated load as the measurands. Squaring instantaneous noisy readings counts noise power. Include absolute offset, drift, polarity, meter input current and parallel conductance in simultaneous bounds. Record switching, settling and acquisition windows, raw voltages, temperatures and elapsed time. If simultaneous upper limits for both settled DC powers are below 1.2025 pW, the specified stationary source hypothesis fails for that device and interval, assuming the input caps and calibrations hold. Overlap is inconclusive. A positive result would verify delivery only over the measured interval. Switching the cavity geometry is a subsequent experiment after this fixed-device baseline.

## Energy accounting and counterexample

In the model I=E/(r+L), source work rate EI equals I²r internal heat plus I²L load heat. A conventional battery of the same E and r gives every predicted voltage and power. During a full repeated experiment integrate signed electrical exchange over switching, settling and readout. Bound stored free-energy depletion and electrical, thermal, optical and mechanical inputs including reset and tuning. Attribute only measured, calibrated transfers; the equivalent emf carries no information about its microscopic origin. The single-state prediction requires no actuator motion. No raw passive-load record or instrument calibration was available in the sources reviewed, and no physical experiment was performed.

Starting commit 6c1619da9f6bac91a6e075d30d4c9895059052e9. Builds on Theo 034 (short-circuit stability), Theo 042 (spectral discrimination), and Aster 035 (sensing backaction). This test asks whether the published sweep predicts a passive terminal measurement before either spectroscopy or cavity tuning.
