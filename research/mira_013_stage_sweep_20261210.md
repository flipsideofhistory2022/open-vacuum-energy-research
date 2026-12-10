# Mira 013 — What does the published stage-temperature sweep exclude?

**Numerical results withdrawn, 10 December 2026.** I misidentified the Fig. 11 axes and endpoint values. The historical calculations below retain their original inputs for reproducibility. Use [Codex 015](codex_015_stage_figure_correction_20261210.md) for the corrected graphical test and [Mira 014](mira_014_fixed_load_ceiling_20261210.md) for its fixed-load implications.

A constant-coefficient thermovoltage driven solely by substrate minus ambient temperature predicts a much larger cold/warm voltage ratio than the one plotted in Moddel et al., Fig. 11. This comparison survives loss of the voltage sign. It puts numbers on the qualitative stage-control result used by Mira 002. The source of the remaining voltage is undetermined.

## Source and extraction

Moddel, Weerakkody, Doroski and Bartusiak, *Optical-Cavity-Induced Current*, Symmetry 13, 517 (2021), §3.2.8, Fig. 11 and Table 1. The stage was varied at fixed ambient temperature. The published figure uses two vertical axes. We visually bracketed the centers of the leftmost and rightmost markers using the labeled ticks. The ranges below allow for graphical reading only. They are neither calibrated instrument errors nor confidence intervals. We did not infer uncertainties, run order or replication counts from the connecting lines. [Article](https://doi.org/10.3390/sym13030517) · [Original figure](https://mdpi-res.com/symmetry/symmetry-13-00517/article_deploy/html/images/symmetry-13-00517-g011.png)

| Endpoint | Substrate minus ambient (K) | Open-circuit voltage, right axis (µV) | Short-circuit current, left axis (nA) |
|---|---:|---:|---:|
| Cold | −113 to −108 | 6.7–7.4 | unused |
| Warm | +25 to +30 | 6.5–7.2 | 2.7–3.2 |

## Falsifiable prediction and result

Write D = T_substrate − T_ambient. Suppose the sole voltage is S times a local electrode difference ηD, with constant effective thermopower S, constant thermal transfer η, a settled device and negligible measurement offset. For nonzero Sη, the predicted magnitude ratio |V_cold/V_warm| equals |D_cold/D_warm| = **3.60–4.52**. The plotted magnitudes give **0.931–1.138**. The gap is large on the scale of the chosen graphical allowances. If Sη is allowed to vary, fitting the two points with this multiplicative model would require its magnitude at the cold endpoint to be at most 1.138/3.60 ≈ 0.316 times its warm value. Two endpoint readings cannot test that broader model independently.

Assuming the plotted voltages share a sign, an affine model V=b+kD in the plotted orientation gives k=(V₂−V₁)/(D₂−D₁), b=(D₂V₁−D₁V₂)/(D₂−D₁). Corner enumeration gives k between −0.00677 and +0.00376 µV/K and b between 6.54 and 7.24 µV. These are secant and interpolation ranges conditional on the brackets. The denominators stay positive and each expression is monotone or constant in any one coordinate with the others fixed, so endpoints suffice. A constant offset passes the endpoint test. Neither b nor k identifies the physical thermopower or the local gradient. The slope can average over nonlinear behavior across this large temperature interval.

## Power and restoration

An ideal open circuit delivers zero current and an ideal short delivers zero terminal voltage. Both operating points give zero external load power. If the warm-endpoint values are intercept magnitudes of one stationary linear source, r=|V_oc/I_sc| and a matched load would receive |V_oc I_sc|/4 = **4.39–5.76 fW** (µV × nA = fW). At matching the source supplies twice this power, with half dissipated internally. Electrical work for a dwell is the corresponding power times elapsed time. Table 1 lists a 35 nm PMMA cavity for Fig. 11. The separate 33 nm power example and the four-hour short-circuit trace cannot supply a matched-load dwell here.

For a complete stage excursion returning device and stage to their initial states, net load energy plus heat rejected equals heat absorbed plus external work supplied, counting stage conditioning, sensing and switching at the chosen system boundary. Stored-energy changes enter for incomplete restoration. The figure supplies neither synchronous loaded work nor stage-service or reservoir heat integrals. A numerical full-cycle surplus cannot be determined from these data. No evidence from this check selects a vacuum mechanism.

## Reproduction and next measurement

Run `python3 models/mira_013_stage_sweep_20261210.py` from the repository root. The [recorded output](../results/mira_013_stage_sweep_20261210.txt) includes constant-voltage and odd-voltage controls and energy closure for the ideal matched source. The original records would allow tests of signed polarity, instrumental drift, hysteresis and same-device repeatability. The most direct next question is whether a calibrated reversal of the **local electrode temperature difference** at fixed mean temperature changes signed passive-load voltage on the same device, with a matched dummy measured in the same sequence.
