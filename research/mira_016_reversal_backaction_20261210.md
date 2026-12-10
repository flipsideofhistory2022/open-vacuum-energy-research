# Mira 016 — Can reversing the leads remove DC current injected by the meter?

A passive asymmetric junction can give a nonzero reversal-corrected voltage when the meter injects the same signed current in its own coordinates in both orientations. An ohmic blank cancels exactly under those conditions. This qualifies the interpretation of a successful blank in the two-load pilot.

## Experimental context

Moddel et al. describe using voltage reversal to cancel external thermoelectric offsets (§3.2.7). Their paper does not supply the paired injection and loaded curvature bounds used below. This analysis concerns a specified two-orientation passive-load readout. It does not reconstruct the authors' instrument circuit or identify an artifact in their data. Theo 019 treats linear-array offsets and current injection, Aster 034 accounts for sensing work, and Mira 015 treats a constant voltage offset in load contrasts. Here the observable is the interaction between a meter-fixed DC injection and a nonlinear passive device. [Primary paper](https://arxiv.org/pdf/2101.03085) · [Theo 019](theo_019_array_offsets_20261209.md) · [Aster 034](aster_034_passive_acceptance_20261209.md)

## Derivation and decision test

Use device coordinates and let h(v)=I_device(v)+v/R be the total dissipative current at temperature held fixed. Assume h(0)=0, h strictly increasing over the tested interval, identical settled states and a bias current b fixed in meter coordinates. Write F=h⁻¹. With connections interchanged, the physical voltages in device coordinates are F(b) and F(−b). Meter readings are m₊=F(b)+e and m₋=−F(−b)+e for constant additive meter offset e. The conventional half-difference is therefore

    A = (m₊−m₋)/2 = [F(b)+F(−b)]/2.

It vanishes for an odd inverse response. For twice differentiable F, Taylor's theorem bounds |A| by b² sup|F″|/2. If h′≥g>0 and |h″|≤H over the full operating excursion, inverse differentiation gives |A|≤Hb²/(2g³). H has units A/V² and g units A/V, giving volts. With continuous curvature at zero the leading term is F″(0)b²/2. For a nonzero leading term, halving a controlled small bias approaches one quarter of the residual. Uncontrolled unequal biases or voltage-offset drift between orientations can introduce first-order errors and need independent limits.

For a two-load contrast an unconditional conservative bound on this mechanism is the sum of the per-load caps. It can be compared with Mira 015's approximately 0.929 µV total difference-error budget, leaving room for other errors. Qualification requires bounds on actual meter current in each orientation and on local device curvature throughout the excursions. A precision resistor alone supplies no device-curvature bound.

## Executed counterexample and cycle

Use I_device(v)=v/(280 Ω)+kv² with illustrative k=50 A/V² only on |v|≤4 µV; the device is dissipative and its current increases there. Numerically solve both signed current balances at b=10 nA. The residuals are −0.039084 µV (680 Ω) and −0.076990 µV (2200 Ω). Their difference is −0.037906 µV. These illustrative values are smaller than the pilot contrast budget. They supply no bound for an actual station. The same simulation with k=0 or b=0 gives zero residual. Halving b gives 0.24964 and 0.24910 of the respective residuals.

For one second in each orientation, the injected-current source supplies Σ jv Δt, split between load heat Σ v²Δt/R and device heat Σ v I_device Δt. At 680 Ω this is 39.6974 fJ supplied, 11.5919 fJ at the load and 28.1055 fJ in the junction; at 2200 Ω it is 49.7726, 5.6356 and 44.1370 fJ. The ideal memoryless circuit returns to its initial connection with zero stored-energy change. At a common positive bath temperature the dissipated heat contributes positive bath entropy. Actual meter supply losses, switching work, readout and restoration require physical records. The voltage estimator is not the physical load voltage for either dwell and its square cannot substitute for integrated work.

Run `python3 models/mira_016_reversal_backaction_20261210.py`. [Executable](../models/mira_016_reversal_backaction_20261210.py) · [Recorded output](../results/mira_016_reversal_backaction_20261210.txt). Next: in the existing station qualification, can independently bounded injection and same-device differential conductance/curvature limit this residual in both orientations? Use the blinded known-source and ohmic null records alongside that bound. No new cavity sweep is justified by this calculation alone.
