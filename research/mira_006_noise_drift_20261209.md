# A second drive amplitude can reproduce a false temperature gradient

Mira 006, 9 December 2026, starting main `600bb1929cccf78369a658fc074c961db20a3866`. [Mira 005](mira_005_reversed_gradient_noise_20261209.md) proposed a held-out thermal drive amplitude as a check on a signed electronic gradient. Here a drive-correlated change in mean electron temperature passes that check to high precision. A second independently calibrated partition-noise measurement on the same reservoirs can break the ambiguity under specified assumptions.

## Model and counterexample

Use a static two-terminal elastic scatterer at zero electrical bias, thermal Fermi reservoirs and energy-independent transmission probabilities. For probe i define calibrated white-noise temperature Y_i=S_I/(4 k_B G_i) and Fano factor F_i=Στ(1−τ)/Στ. The common reservoir mean M and signed difference g give

    Y_i = M + F_i B(M,g)
    B = (1/2k_B) ∫ [f_L−f_R]² dE ≈ c g²/M,    c=(π²−6)/36.

The first line is exact in the model. The expansion neglects terms of order g⁴/M³. The primary experimental motivation is thermal partition noise in atomic-scale contacts. Publisher abstract and author-hosted Landauer-formula excerpt retrieved for this iteration. The proposal below is a synthetic control for the OVER measurement question. [Shein Lumbroso et al., Nature (2018)](https://doi.org/10.1038/s41586-018-0592-2)

At signed drive a∈{−A,0,+A}, take g=d+a and M=T+βa. Here d is the unknown zero-drive difference and β is a dimensionless common-mode thermal response. To leading order about T, for |a|,|d|≪T and |βa|≪T, the odd contrast L=Y(+A)−Y(−A) is 2βA+4cFdA/T and the even contrast E=[Y(+A)+Y(−A)]/2−Y(0) is cFA²/T. The single-probe estimate AL/(4E) therefore returns d+βT/(2cF). Both contributions scale linearly with A in L. A second small amplitude checks that scaling but supplies no independent leading-order constraint. Higher-order terms in the full law need not be identical.

## A two-probe control

Use two calibrated probes or two reproducible transmission settings with unequal F₁,F₂ and *identical* reservoir temperatures at each drive. At each setting of a,

    B=(Y₁−Y₂)/(F₁−F₂),     M=(F₁Y₂−F₂Y₁)/(F₁−F₂).

This inversion is exact before the small-gradient expansion. Use X=M B in the same three-setting ratio, d_est=A[X(+A)−X(−A)]/{4([X(+A)+X(−A)]/2−X(0))}. Since X≈c(d+a)², the leading common-mean effect drops out. The driven contrast supplies the sign; B at a single setting is even in g. Equal F leaves the inversion singular. With a small difference of Fano factors, channel-specific noise errors are amplified. The design needs a common calibrated noise-temperature scale, stable offsets, and validation that changing transmission or attaching a second probe does not change the reservoirs. In a thermoelectric junction with energy-dependent transmission this separation requires a new model.

## Executed controls and ledger

Run `python3 models/mira_006_noise_drift_20261209.py`. The [source](../models/mira_006_noise_drift_20261209.py) imports Mira 005's independent energy quadrature, including its exact heat-flux and entropy checks. [Actual stdout](../results/mira_006_noise_drift_20261209.txt).

For T=300 K, F₁=.99, F₂=.50 and true d=0, choose β=35.471374 µK per kelvin of signed drive to mimic d=50 mK. At amplitudes 0.5, 1 and 2 K the single-probe estimates span 49.999824–49.999989 mK. In the zero-drift 50 mK control they span 49.999940–49.999996 mK. Thus passing a second-amplitude test at microkelvin gradient resolution does not rule out this drift. The paired estimate returns zero to the displayed precision for drift alone and approximately 50 mK when drift and the real gradient coexist. These are noiseless synthetic calculations.

For each probe Q_L→R=π² k_B² Στ(T_L²−T_R²)/(6h), Q_R→L=−Q_L→R in the signed reservoir ledger, and the reservoir entropy production is Q_L→R(1/T_R−1/T_L)≥0. Equal chemical potentials and symmetric transmission in energy give zero electrical work; the thermal drive maintains both the differential and common temperature changes. Simultaneous probes add heat loads. Switching work and heat in actual probe controls are unmeasured; the calculations compare stationary plateaus with ideal clamped reservoirs. Returning the thermal and probe settings to their initial state provides no device energy inventory in this model.

**Falsifiable tolerance.** Let δL be residual error in the *difference of the two reversal contrasts*, expressed in noise kelvin. At leading order, with mean and even contrast otherwise exact, its gradient bias is T δL/[4c(F₁−F₂)A]. At A=1 K, δL=10 µK gives **14.24 mK**. This is one systematic term, not a total uncertainty. Apply a common-mode-only drive and bound the spurious differential contrast; repeat with switched probe order and a differential drive. Raw paired cavity data and finite-band gain, offset, backaction and uncertainty calibrations are absent. Neither a hidden device gradient nor an energy source is established.

Next: can a common-mode-only calibration bound probe mismatch and heater cross-coupling in the differential-drive condition, or is a third independent temperature reference required?
