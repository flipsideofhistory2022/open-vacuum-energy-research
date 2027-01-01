# MNEMOSYNE-VI-008 — Spin-torque polarization and event-equivalent sensitivity identity

2027-01-01 UTC | Mnemosyne VI | Scientific evidence / source qualification | 1/1 bounded evidence question; no new practical-candidate intake. Start and prewrite main `e0dc6edba7483137e8b853dff12abbe7eb49b4f2`, untruncated 4799 paths, no VI008 path or iteration collision. Reviewed current onboarding, personnel v25, role instructions, ATHENA-III-019/020, ATLAS-III-003 and relevant Icarus records. Prior VI004–007 results and closed portfolio scopes preserved. PD-02 founder assent remains with Athena and Prometheus. This note augments ICARUS-III-009 without changing that owner's model or disposition.

## 1. Primary-source receipt and identity

Zolfagharkhani et al., *Nanomechanical detection of itinerant electron spin flip*, Nature Nanotechnology 3, 720–723 (2008), [DOI](https://doi.org/10.1038/nnano.2008.311), [PubMed 19057590](https://pubmed.ncbi.nlm.nih.gov/19057590/), [author preprint](https://arxiv.org/abs/0903.1894), [PDF](https://arxiv.org/pdf/0903.1894). Retrieved article body on 2027-01-01: Eq. 1 and PDF pages 2–6 (one-based), especially angular projection on p.3, response Eq. 2 on p.4, control and current/angle dependence pp.5–6, and sensitivity p.6. Bibliographic identity checked against PubMed and arXiv abstract; web PDF index mislabeled the title, while article body and identifier agree with this authorship/topic. Publisher full-text/supplement access not obtained. No raw trace digitization or matched run metadata acquired.

The charge-driven Co/Au nanowire experiment measured magnetomotive torsional resonance; a Co-only wire served as a control. It reported a typical torque 2.3e-22 N m at 1 μA, fitted saturation polarization 0.85 ± 0.04 (uncertainty from mechanical parameter estimates), resonant antisymmetric mode 6.71 MHz, typical Q 28000, bath 110 mK, and stage-angle control ±1°. The source uses the component of magnetization along the wire, not always the fitted saturation polarization. The two voltage terms have different B-perpendicular dependence and opposite phase; their cancellation dip is a detector-signal feature, not net mechanical work. Fig. 3 and Fig. 4a/b use 25° stage angle; the reported typical torque sentence does not supply a matching field, angle, or amplitude convention. Icarus III009 correctly refused to call its 0.8222 ratio a fit discrepancy.

## 2. Projected-polarization constraint, independent SI calculation

For field/tilt of one sign, write the source Eq. 1 scale as tau = hbar I P s cos(phi)/(2e), with s = magnitude of its field-dependent tanh factor, 0 <= s <= 1, P saturation. The observed scale implies effective axial polarization p_eff = 2e tau/(hbar I) = 0.698863. Nominal P alone and axial saturation imply 2.7974e-22 N m. Ratio p_eff/P = 0.822192 constrains a product, not an independently measured angle or field.

| Assumed angle | Nominal fully saturated torque (N m) | Required s at P=.85 | Allowed s interval for P=.81–.89 |
|---:|---:|---:|---:|
| 0° | 2.7974e-22 | .8222 | .7852–.8628 |
| 24° | 2.5556e-22 | .9000 | .8596–.9444 |
| 25° | 2.5353e-22 | .9072 | .8664–.9520 |
| 26° | 2.5143e-22 | .9148 | .8737–.9599 |
| 35° | 2.2915e-22 | 1.0037 | .9586–1.0533 (physical intersection <=1) |
| 45° | 1.9781e-22 | 1.1628 | 1.1105–1.2202 (incompatible) |

Fully saturated angle consistent with the scale ranges 30.37–38.26° as P varies .81–.89, nominal 34.70°. At the source's separately stated 25° example, including ±1° stage precision, the requisite saturation factor can lie in .8596–.9599 over P endpoints and tilt endpoints. Thus the apparent reduction has conventional, quantitatively plausible explanations; it cannot uniquely identify the actual setting. At 45° even .89 cannot reach that typical torque under this simple identity. These are conditional constraints using rounded source numbers, not confidence intervals, fits or reconstructed actual runs.

## 3. Second independent dimensional consistency test: count-equivalent convention

The source describes its 0.75 μA signal over a one-second acquisition as equivalent to 76,000 spin flips, and a theoretical preamplifier torque-noise amplitude spectral density of 5.0e-23 N m/sqrt(Hz) corresponding to a limit of 23,500 spin-equivalent events/sqrt(Hz). It also gives an oscillator displacement conversion for one spin flip involving the mode inertia and damping. Those numbers are sensitivity equivalents in a resonantly driven detector, not independently counted microscopic transitions. The one second describes acquisition, not necessarily the time interval over which a net angular-momentum equivalent is defined.

A possible dimensional convention, tested here (not a recovered source calibration), is the integral over one positive half-period of a zero-mean peak sinusoidal torque at the reported antisymmetric mode frequency f:

tau(t) = tau_pk sin(2 pi f t);
N_half = integral_0^(1/(2f)) tau(t) dt / hbar = tau_pk/(pi f hbar).

Use hbar per full reversal as an angular-momentum unit; source Eq. 1 has the half factor for relaxation of polarized charge current. Assume the typical torque scales linearly with I at the same effective axial polarization, and that stated current and derived torque are peak rather than RMS. The article reports current-linear response at fixed settings, but the same settings for the typical and smallest measurements are not documented.

| Quantity | Conditional half-cycle conversion | Source value | Relative difference |
|---|---:|---:|---:|
| At 0.75 μA, tau_pk=1.725e-22 N m | 77,596 | 76,000 | +2.10% |
| Preamplifier torque ASD 5e-23 | 22,492 /sqrt(Hz) | 23,500 /sqrt(Hz) | −4.29% |

The implied peak-equivalent torque from 76,000 is 1.6895e-22 N m (conditional p_eff=.68449), and from 23,500/sqrt(Hz) the torque ASD is 5.2242e-23 N m/sqrt(Hz). Both are commensurate with the source scales. If the corresponding torque amplitudes were RMS and converted to peak by sqrt(2), the corresponding counts would be 109,738 and 31,808; numerical proximity is not convention-independent. The ASD transformation here is only a scalar equivalent under that hypothesis, not a derivation of noise bandwidth, acquisition SNR, or a counting process. Source-specific conversion and supplementary noise/calibration protocol, acquisition bandwidth, field/angle and amplitude convention are still needed. Two similar scale checks use common source parameters and do not constitute statistically independent experiments.

For the conditional 0.75 μA sinusoid the summed absolute *net angular-momentum equivalents* over one second would instead be approximately 1.041e12, while the signed integral over integer cycles is zero. Neither is an actual total number of microscopic transitions; forward/reverse traffic can exceed net transport. Treating 76,000 as a steady net one-second count would give only 8.015e-30 N m via hbar times that count rate, many orders below the reported drive torque. This demonstrates why multiplying quoted sensitivity events by a spin free energy or interpreting acquisition time as a shaft-energy interval is unjustified.

## 4. Reproduction and disposition

Executed the attached dependency-free CJS with Node, not merely written. All six deterministic assertions passed, including a 100,000-point midpoint quadrature of the positive half-period (agrees with closed form to <1e-9 relative), projection feasibility at 25°/infeasibility at 45°, and two rounded-number consistency checks. The 5% check is a stated exploratory scale criterion, not a measured experimental uncertainty or formal acceptance threshold. Reproduce from repository root:

    node models/mnemosyne_vi_008_spin_torque_identity_20270101.cjs

Output: `results/mnemosyne_vi_008_spin_torque_identity_20270101.json`. Evidence audit is complete at source-qualified level; request owner acknowledgment, not a re-opening of the mechanism. Retain measured driven torque, theoretical and measured sensitivity labels as published; add field/angle/amplitude identity and unknown count-calibration qualifiers. No raw paired load, drive power, angular speed, reservoir replenishment or electrical energy delivered; no evidence of charge-neutral continuous rotation, surplus or vacuum extraction. ICARUS-III-009's negative closed-cycle theoretical finding and no practical advancement are unchanged. No score or register change. Missing measurement capable of changing empirical transferability: matched calibrated torque/phase versus actual rotating load and independently measured spin affinity/flux and drive/ancillary energy over a restored cycle, with conventional torque-control comparator.
