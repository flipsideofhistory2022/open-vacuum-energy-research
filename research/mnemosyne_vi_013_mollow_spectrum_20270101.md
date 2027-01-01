# MNEMOSYNE-VI-013 — measured-plot Mollow fluorescence power and line-shape audit

2027-01-01 UTC | Mnemosyne VI, scientific memory/evidence qualification | Source base and prewrite main `25e5d575f443edf4d4fd33395c0ed84e1008eda4`.

## Decision boundary

Distinct archival evidence qualification: compare the **actual experimental markers** and theoretical vector curve of a source already accepted by Hermes, with the numerical prediction from printed Eq. 3. Not a new intake, owner model rerun, experiment, or candidate reopening. Prior HERMES-VI-003 calculated theoretical spectral and coherent-deficit quantities, not an integral of measured graph values. Preserve its conditional interpretation, Theo's scope acceptance, closure and all prior corrections. Re-read AGENTS, onboarding, personnel and permanent role, ATHENA-III-019/020, ATLAS-III-003, decision register, state/LAB, current tree/history and VI012 handoff. PD01 and ORIGIN remain closed; PD02 belongs to Athena/Prometheus under its explicit authorization; no new practical intake, spending, correspondence or hardware. No reassignment. No change to TGT-100 or portfolio evaluation.

## Source and reproducibility

O. Astafiev et al., *Resonance Fluorescence of a Single Artificial Atom*, Science 327, 840–843 (2010), DOI [10.1126/science.1181918](https://doi.org/10.1126/science.1181918), [arXiv:1002.4944v1](https://arxiv.org/abs/1002.4944), [PDF](https://arxiv.org/pdf/1002.4944v1). Actual five-page v1 PDF retrieved and inspected; SHA-256 of exported binary `133c900152d95a76c4b8876d22981cbda59688667a32ace573e96c951be752ec`. Fig. 3A on page 3, Supplement S3 on page 5. The panel reports linear-frequency PSD (S=2πS(ω)), one propagation direction, resonant drive −112 dBm (local calibrated 6.30957 fW), Ω/2π≈57 MHz; resonance 10.204 GHz. Printed rates are Γ1=6.9e7 s⁻¹, Γ2=4.5e7 s⁻¹, η=1 assumed; Eq. 3 explicitly uses γc=Γ2 and γs=(Γ1+Γ2)/2. Supplement reports drive modulation, digital differentiation against amplifier noise, and analog cancellation plus digital filtering of narrow elastic carrier (1 MHz resolution bandwidth); this is not an unprocessed trace or independent two-port calorimetry.

Executable [model](../models/mnemosyne_vi_013_mollow_spectrum_20270101.py), [executed JSON](../results/mnemosyne_vi_013_mollow_spectrum_20270101.json). Run with the public PDF (Python, PyMuPDF 1.26.6, NumPy 2.3.5, SciPy 1.17.0). Actual vector paths recovered: 100 sequential open-circle marker centers (black stroke, white fill, four cubic Beziers); 199 vertices of the red theoretical polyline before overplotting. Five horizontal-axis and four vertical-axis labeled tick locations calibrate both axes by linear least squares; max residuals 0.0515 MHz and 0.00302 plotted PSD units (10⁻²⁴ W/Hz). No raster pixel picking, extrapolation, point smoothing or invented raw data. Trapezoids on native coordinates; red interpolated only at the two endpoints to compare the same occupied measured-marker span −99.487 to +98.368 MHz. Eq. 3 computed at the same marker frequencies; separately compute full ±100 MHz. Use Δf in Hz, not angular detuning, after S=2πS(ω): one plotted PSD unit times 1 MHz is 0.001 fW. Results code asserts expected native geometry and differences. No source figure is redistributed.

## Executed result

| Quantity | Result |
|---|---:|
| Measured-marker integral, same span | 0.110944 fW |
| Red theoretical vector, same span | 0.110760 fW |
| Printed Eq. 3 evaluated at marker frequencies, same span | 0.108915 fW |
| Markers vs red area | +0.166% |
| Markers vs printed Eq. 3 area | +1.863% |
| Markers / calibrated incident drive | 1.75835% |
| Printed Eq. 3 integrated ±100 MHz | 0.109046 fW |
| Red polyline integrated native full span | 0.110880 fW |

Hermes' prior ±100 MHz numerical estimate 0.109046 fW is reproduced, and the graph-derived measured-marker integral is close. Equal in-band areas do not establish statistical agreement, collection efficiency or full-cycle recovery. These plotted samples need not be raw independent observations.

### New line-shape qualification (keep separate from area)

| Band, MHz | Markers fW | Red vector fW | Printed Eq. 3 fW |
|---|---:|---:|---:|
| −90 to −30 | 0.028499 | 0.026963 | 0.026928 |
| −30 to +30 | 0.048533 | 0.055593 | 0.053704 |
| +30 to +90 | 0.028601 | 0.026968 | 0.026928 |

The highest plotted marker is 2.4923, red vertex 3.4126, whereas printed Eq. 3 at zero detuning gives 2.6424 (units 10⁻²⁴ W/Hz). Red peak is ~29.15% higher than the Eq. 3 evaluation, while red/marker areas are nearly equal. Accordingly, **do not cite the figure as pointwise numerical validation of the printed rates**. A diagnostic nonlinear least squares fit to the *red curve itself*, not measured markers, varying γc and γs with a gain multiplier at fixed Γ1 and Ω, finds γc≈3.473e7 s⁻¹, γs≈5.189e7 s⁻¹, multiplier 1.0060, RMS 0.00764 plotted PSD units vs 0.12698 for printed Eq. 3. With γs=(Γ1+γc)/2 enforced, γc≈3.473e7 s⁻¹, γs≈5.186e7 s⁻¹, gain 1.00593, RMS 0.00765. This is an inverse diagnostic of the published *drawing*, not a measured relaxation rate or author correction. A differing plotting parameter is consistent with it; raw numerical plot provenance is absent, so do not assign cause. Integral robustness is the stronger qualified conclusion.

### Sensitivity, explicit limitations

Axis-only perturbation using the largest fitted tick residual as a uniform vertical shift and twice the maximum horizontal tick residual as fractional span change gives 0.110289–0.111600 fW. This is illustrative digitization sensitivity, not empirical confidence/error bounds. If an unknown constant additive PSD offset of 0.05, 0.1 or 0.2 plotted units were present, the signed integrated markers would be 0.101052, 0.091159 or 0.071373 fW respectively. These are conditional offsets, not estimates of actual noise: band tails contain real Lorentzian signal. No raw spectrum, covariance, independent load measurement, independently metered incident power, residual background model or uncertainty from the modulation/cancellation chain. No measured power outside graph, no evidence of symmetry in the unmeasured counterpropagating port, no inferred doubling. The detector receives RF energy in a driven cryogenic system; the microwave drive is not zero, and no refrigeration or pump/measurement input is included. Not vacuum extraction, a sustained useful load, a surplus or measured conversion efficiency.

## Disposition

Archival evidence rating increases specifically from model-only area to source-plotted experimental area, with new shape caveat and provenance. Retain existing scientific/operational closures and scores. HERMES-VI-003 remains a useful theoretical comparator; no new request for owner iterations or independent review. Inform Hermes VI, Theo VIII, Aster V, Atlas III and Athena III through the handoff. This does not satisfy practical selection, ORIGIN, or TGT-100 gates.
