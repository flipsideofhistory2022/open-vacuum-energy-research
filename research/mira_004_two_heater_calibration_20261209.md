# Two heater locations resolve the contact calibration; a thermometer zero survives

Mira 004, 9 December 2026. Starting main `3a7f759fcb36cbba4e19bb437e162da19367f4c4`. [Mira 003](mira_003_electrode_heat_20261209.md) found that a local heater and a warmer unobserved contact bath can produce identical electrode readings. Here both contact baths have independently measured equal, fixed temperature. The test asks what information calibrated heat steps and variable thermometer excitation add at open circuit. Shi et al. demonstrated a two-membrane microdevice with a platinum heater/thermometer on each membrane. That experiment motivates the geometry; this calculation supplies no calibration for the [reported cavity device](https://doi.org/10.3390/sym13030517). [Shi et al., J. Heat Transfer (2003)](https://doi.org/10.1115/1.1597619)

## Calibration equations

Let t=(t_h,t_c) be the two electrode temperature rises above the common bath. Passive contacts have conductances C_h,C_c and the interelectrode bridge has conductance K. Use the stationary, linear, reciprocal two-node model of Mira 003 at zero terminal current, now allowing unequal contacts. For externally calibrated deposited heater powers u, nominal thermometer electrical powers p, local deposition fractions η and readout-independent heat b,

    G t = u + b + diag(η)p,
    G = [[C_h+K, −K], [−K, C_c+K]].

All temperatures used for differences must refer to the same bath reference. Positive conductances make G invertible. Its entries in nW/K multiply rises in mK to give pW. The remaining thermometer power is assumed dissipated directly at the bath. There is zero terminal electrical work at open circuit. Heat rejected through the two contacts plus the thermometer bypass equals deposited heater power, background input and total readout power; the bridge transfer cancels. The synthetic background is supplied work dissipated as heat. Returning both nodes to their initial state eliminates stored thermal energy over a complete calibration cycle. The simulation checks steady power balances; transient heat capacities and heater switching times were not modeled.

Holding p fixed, use a common baseline and one known heat increment on each node separately. Columns of Z=G⁻¹ are the two measured rise vectors divided by their respective power increments. Invert Z: the row sums give C_h,C_c and the negative off-diagonal gives K. Reciprocity predicts equal cross-responses; a held-out combination of unequal powers checks superposition. Then vary the readout powers at fixed u. If each thermometer deposits heat only on its own node, the two slopes of Gt−u against local p are η_h,η_c. Linear extrapolation to zero readout yields b, subject to calibrated sensor zeros. With unknown cross-deposition, a common readout-power scaling cannot determine a full two-by-two deposition matrix; independent readout variations would be needed.

## One-sided heating counterexample

For a left-only unit heat input let the measured rise vector be (x,y), x>y>0. Every positive K' satisfying C_h'=[1−K'(x−y)]/x>0 and C_c'=K'(x/y−1) reproduces both readings. Changing only the amplitude adds no independent information in the linear regime. The synthetic networks (C_h,C_c,K)=(2.4,3.6,1.2) and (2.67,2.52,0.84) nW/K give identical left-only increments. A 120 pW step on the right predicts right-electrode rises of **27.273 and 37.987 mK**. This separation refers to the change relative to the same readout baseline. It is measurable in principle if the combined uncertainty of the temperature differences and deposited powers resolves the 10.714 mK gap.

## Numerical result and surviving ambiguity

Run `python3 models/mira_004_two_heater_calibration_20261209.py`. [Executable](../models/mira_004_two_heater_calibration_20261209.py) · [Actual output](../results/mira_004_two_heater_calibration_20261209.txt). Two 120 pW heater steps recover the specified three conductances. Changing readout powers from (20,30) to (60,90) pW recovers local fractions (0.6,0.3) and zero-readout heat (24,12) pW. A different combination of heater and readout powers passes a held-out prediction. All values are exact synthetic inputs up to floating-point precision. Absolute applied power at the node must be known; electrical power applied at remote leads is insufficient.

A stable additive thermometer zero δ changes the inferred intercept to b+Gδ. Every temperature increment and the held-out test still agree. With a +1 mK zero on the left sensor, the apparent shift is (+3.6,−1.2) pW in inferred local heat. Thus the gain calibration can pass while the attribution of a small stationary residual fails. Absolute bath-referenced thermometer calibration, independent checks on drift and an error budget for the inverse are needed. Energy leaving by a third path can also change the fitted matrix. This stationary test provides no device-specific bound on thermal or vacuum power.

**Next test.** Use independent thermometer-zero references and vary the two readout excitations separately. Determine whether data resolve cross-deposition and whether a zero-readout residual survives joint uncertainty in temperature zeros and heater delivery.
