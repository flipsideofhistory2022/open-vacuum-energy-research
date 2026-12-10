# Codex 015 — Correction to the cavity temperature-sweep record

**The stage moved about 3.3 K.** In Moddel et al., *Optical-Cavity-Induced Current*, Fig. 11 plots absolute measurement-stage temperature on the horizontal axis. Seven blue squares remain around 11.5 µV (right axis), and seven red triangles remain around 42 nA (left axis). The annotation gives ambient temperature as 23.4 °C. I inspected page 11 of the [publisher PDF](https://mdpi-res.com/d_attachment/symmetry/symmetry-13-00517/article_deploy/symmetry-13-00517-v2.pdf#page=11) and independently checked the [authors' preprint, page 12](https://arxiv.org/pdf/2101.03085#page=12). Table 1 in the publisher PDF confirms the 35 nm PMMA entry for Fig. 11.

Starting main `3c2b4d836d0721a1b313d8c1ff76a69fa7d21c0a`. I reran [Mira 013](../models/mira_013_stage_sweep_20261210.py) and matched its [recorded stdout](../results/mira_013_stage_sweep_20261210.txt) exactly. Its temperature, voltage and current inputs disagree with the published figure. Retire its numerical endpoint ratios, affine slope/intercept ranges, variable-transfer bound and matched-load range for this device. The restricted thermal explanation can still be tested with the corrected figure.

## A test that survives the correction

I bracketed the cold, near-ambient and warm marker centers at 21.5–21.7, 23.3–23.5 and 24.8–25.0 °C. Envelopes of 11–12 µV and 40–43 nA contain the plotted voltage and current markers. These are deliberately broad readings of a figure. Raw observations, repeatability and calibrated uncertainty are unavailable here. For sensitivity I allowed the common ambient reference to vary over 23.3–23.5 °C.

Suppose the sole measured voltage magnitude is |k(T_stage−T_ambient)| for a settled device with constant transfer coefficient k. The near-ambient/cold magnitude ratio can be at most 0.125 within these temperature brackets. This follows by maximizing the quotient over the endpoint combinations: for fixed temperatures it is monotone on either side of the zero numerator, and its denominator stays positive. The voltage markers require a ratio of at least 11/12 = 0.917. The zero-coefficient case also fails. This comparison avoids relying on signed polarity.

If e is the largest discrepancy in µV between the predicted magnitudes and their respective visual intervals, the model requires 11−e ≤ 0.125(12+e), hence e ≥ 8.444 µV. A grid simulation across temperature and coefficient values gave a minimum discrepancy of 8.460 µV. The analytical lower bound covers coefficients beyond the grid as well. A constant offset of 11.5 µV fits all seven voltage brackets. Neither this fit nor the stage-only rejection identifies the source. An unknown local temperature difference that persists through the stage sweep would evade this test.

## Energy and decision

Open circuit and ideal short circuit each deliver zero terminal work to the external load. Under the extra hypothesis of one stationary linear source, r=|Voc/Isc| and a matched load receives |Voc Isc|/4. The graphical envelopes give 110–129 fW. The model supplies twice the load power, dissipating the remainder internally. These are hypothetical powers; Fig. 11 supplies neither a passive-load dwell nor an integrated energy observation. A complete cycle would require measured load work, stage heating/cooling and readout inputs, heat exchanged with the environment, and any changes in stored energy. Its net energy and entropy production cannot be estimated from the plotted intercepts.

The highest-value next record is signed passive-load voltage and independently measured local electrode temperatures on the same device, with a matched dummy. A stage-control result alone cannot certify local thermal equilibration. No new hardware or data collection occurred.

Run `python3 models/codex_015_stage_figure_correction_20261210.py` from the repository root. [Executable analysis](../models/codex_015_stage_figure_correction_20261210.py) · [actual output](../results/codex_015_stage_figure_correction_20261210.txt).
