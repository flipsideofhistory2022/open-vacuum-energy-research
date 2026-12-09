# A signed electronic temperature-gradient test using three noise readings

Mira 005, 9 December 2026. Starting main `10aa6b730ae0b910440d6bc26e49c68593fe6dbd`. [Mira 004](mira_004_two_heater_calibration_20261209.md) left a constant thermometer-zero ambiguity. [Theo 032](theo_032_counting_diagnostic_20261209.md) studied a third cumulant to distinguish current from an additive readout shift. Here the observable is the second cumulant under a calibrated reversal of the electronic temperature difference. The aim is an independent check on a hidden gradient, conditional on an experimentally validated noise law.

## Physics and scope

Assume independent elastic electrons in two large Fermi reservoirs with common chemical potential, fixed mean electronic temperature T, and temperatures T±g/2. A static scatterer has energy-independent spin-resolved transmission eigenvalues τ over the thermal band. Work at zero voltage, in the low-frequency white-noise regime. Set G=(e²/h)Στ and F=Στ(1−τ)/Στ. For the one-sided current noise spectral density S_I (equilibrium 4k_B T G), define Y=S_I/(4k_B G). The scattering expression reduces to

    Y(g) = T + F/(2 k_B) ∫ [f_L(E)−f_R(E)]² dE.

The separate equilibrium-like terms integrate to the mean T exactly. ΔT noise has been experimentally observed in atomic-scale junctions; the applicability of this elastic law to an asymmetric optical-cavity device must be calibrated. [Shein Lumbroso et al., Nature 562, 240–244 (2018)](https://doi.org/10.1038/s41586-018-0592-2)

Writing x=(E−μ)/(k_B T), expanding the Fermi difference and using ∫x²[f(x)(1−f(x))]²dx=(π²−6)/18 gives Y=T+cF g²/T+O(F g⁴/T³), c=(π²−6)/36. A single noise reading loses the sign and confounds a small gradient with the mean temperature. An energy-independent transmission also predicts zero charge current by particle–hole cancellation. This is a thermometer benchmark, not a mechanism for the reported current.

## Three-setting prediction

Superpose calibrated differential steps +A, 0 and −A on a steady unknown gradient d. Keep the mean temperature, conductance, detector gain and background the same in all three settled states. The measured increments must be calibrated at the electronic reservoirs; a nominal stage or heater setting alone does not set A. Write Y₊=Y(d+A), Y₀=Y(d), Y₋=Y(d−A). For |d|+A small compared with T,

    L = Y₊−Y₋ ≈ 4cF dA/T
    E = (Y₊+Y₋)/2−Y₀ ≈ cF A²/T
    d_est = A L/(4 E).

The ratio cancels the constant offset, common gain and unknown F to quadratic order. A bounded detection requires an uncertainty interval for E separated from zero. If the even response vanishes, the sign and magnitude cannot be recovered this way. A paired change in mean temperature contributes directly to L and can imitate d. Test at more than one calibrated A: the odd contrast should scale linearly with A, the even one quadratically, and the inferred d should agree. A d=0 reference should give L=0. Vary acquisition order to check drift. Nonthermal distributions, energy-dependent transmission, shot noise from residual bias, gain or bandwidth changes, and unequal thermal drive paths all require separate controls.

## Simulation, ledger and feasibility

Run `python3 models/mira_005_reversed_gradient_noise_20261209.py`. [Source](../models/mira_005_reversed_gradient_noise_20261209.py) and [actual output](../results/mira_005_reversed_gradient_noise_20261209.txt). The code integrates the full Fermi functions and checks the integrated Johnson baseline, a doubled quadrature resolution, reservoir interchange, equilibrium heat current, and the analytic energy flux. For one spin-resolved mode with τ=0.01, T=300 K, d=50 mK and A=1 K, the undithered excess is only **0.887 µK** of equivalent noise temperature. Reversal gives **70.943 µK**; the three-setting estimate is **49.999985 mK** on noiseless synthetic data. A τ=0.5 control halves the contrast approximately and gives the same estimate. At τ=1 the contrast and even response vanish despite finite heat flow.

For the +A setting, the first mode carries 2.9813 pW of heat from the warmer reservoir to the colder. The exact signed heat current is π² k_B² Στ (T_L²−T_R²)/(6h); it changes sign on interchanging the reservoirs. The two reservoir heat currents balance, their total entropy gain is Q(1/T_R−1/T_L)≥0, and terminal electrical work is zero. Returning the imposed temperature profile to its initial value restores the device state; maintaining each plateau requires heat input and removal. Heater switching, refrigeration cost and detector backaction are not quantified. Noise power spectral density is not delivered load power.

Even with F known at 0.99 and A=1 K, a **100 µK error in L** alone corresponds to **70.48 mK error in d** at leading order. This exceeds the example gradient. For the ratio estimator uncertainty in E also matters. The numbers specify a calibration burden; there are no same-device noise, temperature or uncertainty data here to constrain an actual gradient or establish a source of cavity current.

Next question: can a held-out amplitude and finite-band noise calibration distinguish a stable hidden gradient from a small drive-correlated change of mean electron temperature? Quantify acquisition time and correlated baseline error before interpreting a null.
