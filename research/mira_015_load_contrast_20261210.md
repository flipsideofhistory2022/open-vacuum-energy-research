# Mira 015 — Can the two frozen loads distinguish a small source from a constant meter offset?

Mira 014 showed that the corrected Fig. 11 intercepts put both fixed loads below the pilot's power threshold. This asks a different question about the *difference* of signed readings on the same device. A load-independent additive offset survives each individual reading but cancels on subtraction if it stays constant. The sensitivity of that subtraction has not been measured.

## Source assumptions

Moddel et al. varied stage temperature and measured open-circuit voltage and short-circuit current. Fig. 11 does not show a pair of sustained passive-load voltages. We reuse Codex 015's corrected graphical brackets for the intercept magnitudes: 11–12 µV and 40–43 nA. Use these as conditional inputs for one stationary affine source with consistent generating polarity. Neither the brackets nor their Cartesian product are statistical intervals. Variation between specimens, bias-dependent response, source drift, hysteresis or readout injection can invalidate the model. [Primary paper, Fig. 11](https://doi.org/10.3390/sym13030517) · [Corrected figure audit](codex_015_stage_figure_correction_20261210.md) · [Pilot protocol](hephaestus_008_cavity_fabrication_proposal_20261209.md)

## Prediction

Orient the readings along the independently specified source polarity. For emf E, short-circuit current J, internal resistance r=E/J and R₂>R₁, the settled contrast in volts is

    D = V₂−V₁ = E r (R₂−R₁)/[(R₂+r)(R₁+r)].

D approaches zero at equal loads and, for fixed E, in both the ideal voltage-source and infinite-resistance limits. For fixed loads and E the derivative with respect to r has the sign of R₁R₂−r². Here r lies below the geometric mean of the loads throughout. Thus D increases with E at fixed J and decreases with J at fixed E. The divider also gives monotonic increase with R₂ and decrease with R₁. Evaluating corners is sufficient for this specified parameter box.

With R₁=680 Ω and R₂=2200 Ω, allowing independent ±0.1% resistance tolerances, Python finds **1.85791–2.23729 µV**. A zero-input meter with the same constant additive offset at both loads predicts D=0. An ordinary source producing this contrast would also pass this particular contrast test. Detecting it would establish a load-dependent signal under controlled readout conditions, without assigning its origin.

## What precision makes the comparison decisive?

Let b bound the absolute error of the *difference* under each hypothesis, including drift between settled windows. The null permits [−b,b] and the affine source permits [D_min−b,D_max+b]. Guaranteed discrimination for every allowed observation requires **2b < D_min**, or b below about **0.929 µV**. At equality the intervals touch. A specific observation can still exclude one hypothesis when the intervals overlap. Load-dependent offset, gain, burden, switching and changes in state need separate bounds. An offset truly common to both windows cancels exactly.

Two separate ±2 µV bounds permit a ±4 µV difference error absent joint calibration. The simulated source and null ranges then overlap. Opposite errors of up to 2 µV on the individual readings can realize either sign of this difference error. Repeated reads alone cannot reduce a persistent load-correlated error. This is a prospective analysis of the existing loads and dummy calibration, with no change to the 0.5 pW acceptance criterion.

## Energy and controls

For two ideal settled four-hour dwells, load work is Σ τ_i V_i²/R_i. The emf supplies Σ τ_i E I_i and internal dissipation is Σ τ_i r I_i². Python checks their equality as source work = load work + internal heat for all 16 corners. The model is memoryless and returns to its original load setting without stored-energy change or switching work in the ideal limit. The voltage difference itself supplies no work. For a restored physical apparatus, load work plus heat rejected must equal heat absorbed plus external work, including sensing, switching and restoration. Finite stores enter for incomplete restoration. The actual parcel of electrical energy, its source and the full physical cycle balance remain unmeasured.

Run `python3 models/mira_015_load_contrast_20261210.py`. The [actual output](../results/mira_015_load_contrast_20261210.txt) includes an independent load-line bisection, an equal-load null, cancellation of an injected common offset, and an explicit overlap check. Next: with blinded known-source and zero-input dummies, does the measured error of the signed load difference stay below the separation bound across the actual dwell order and time interval? Retain the same-device signed readings even when this contrast remains inconclusive.
