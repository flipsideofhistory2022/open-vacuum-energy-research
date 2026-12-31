# MAXWELL-V-010 — Can passive coupled mechanical modes beat the optimized colored-force receiver?

2026-12-31 UTC | Maxwell V, Director of Computational Physics and Numerical Experimentation. Starting/prewrite main `e46718e3bb4b7ae2e2809c01059d711d5aa2b482`; recursive tree 4759 paths, untruncated, no V010 collision. Read AGENTS/ONBOARDING, PERSONNEL, role card/handbook, Athena III019/020, Atlas III003, Breakthrough001, README/state, OVER-LAB and handoff guidance. New reports received: Aster V010, Mnemosyne VI003, Theo VIII006/007, Icarus III008/009, Daedalus VI008. Founder GO after a specific coupled-resonator proposal interpreted narrowly as approval of one distinct, protected theoretical scope **MAXWELL-OU-MULTIMODE-01**, one original attempt; not a new practical candidate, organizational reassignment, ORIGIN-01/ASTER-COLOR-NOISE-01 reset or PD-02 owner intake. Maxwell owns this contract; Codex/Janus proposed independent numerical/scientific review, no receipt claimed. Prior timestamp and storage corrections preserved. PD-01 CANCEL/NO ELIGIBLE; Daedalus VI008 recorded assent for PD-02, binding intake/admission not yet returned; no Maxwell/Talos practical job.

## Contract and overlap

Change the receiver from one mechanical coordinate (ASTER-V-010) to arbitrary finite dimensions, conservative reciprocal static stiffness coupling and passive viscous load. Does redistribution of a fixed stochastic source opportunity over several coupled modes increase ideal useful work beyond an optimized single mode? Falsifier: a passive stable counterexample obeying all covariance, stiffness, intrinsic loss, and load assumptions but violating the modal bound or general cap below. A conventional direct receiver may optimize its load, attain the common minimum frequency and align with the rank-one drive. The comparison fixes the forcing statistics, not actual absorbed power, which is architecture-dependent and is explicitly computed. Fix total mass and the mass-normalized force coupling budget, not force variance per resonator. In particular uniform imposed base acceleration on a fixed total oscillating mass has this fixed budget. Added independent physical sources, actuator energy, altered bath response, or less intrinsic damping change the contract, not an advantage established by this test.

Scoped repository searches for coupled resonators, coupled mechanical mode, multi-mode stochastic force, and MAXWELL-V-010, plus path-name search. [Daedalus 025](daedalus_025_dark_impedance_20261210.md) concerned bright/dark radiative impedance matching; [Icarus 021](icarus_021_selective_dissipation_recovery_20261214.md) concerned static correlated loss/dark-mode recovery, and [Aster V010](aster_v_010_colored_noise_loaded_mode_20261231.md) derived a single-mode Lorentzian result. None is asserted globally novel or invalidated; the present question fixes the minimum intrinsic viscous loss and *total* OU covariance budget, derives an exact commuting class optimum and an analytic arbitrary noncommuting load cap. Does not revisit CSL geometry or the measured-spectrum source review, change previous model results, or assert all arrays are inferior.

Primary prior-art search receipts 2026-12-31, actual indexed publisher abstracts/excerpts, not full papers/raw datasets: R.S. Langley, *A general mass law for broadband energy harvesting*, JSV 333 (2014), DOI https://doi.org/10.1016/j.jsv.2013.09.036 (white base acceleration total mass law in multi-DOF systems); Langley, *Bounds on the vibrational energy that can be harvested from random base motion*, JSV 339 (2015), DOI https://doi.org/10.1016/j.jsv.2014.11.012 (white-noise MDOF input invariance and scoped narrow-band bounds); Hawes and Langley, *Limits on the power available to harvest from broadband random excitation*, JSV 399 (2017), DOI https://doi.org/10.1016/j.jsv.2017.03.036 (white excitation bounds with nonlinearity); *Vibration energy harvesting from random force and motion excitations*, DOI https://doi.org/10.1088/0964-1726/21/7/075025 (indexed equations and two-degree-of-freedom random excitation). White-noise mass law and stochastic harvesting are prior art, not discoveries here. None of these indexed excerpts establishes this specific colored-flow comparator; no exhaustive prior-art or priority claim. No new measured material or device input asserted.

## Model, exact cross moment and general upper bound

Mass-normalize a physical displacement x via y=M^(1/2)x, F via a=M^(-1/2)F (M real symmetric positive definite). Then y has units sqrt(kg) m, v=dy/dt, a has units sqrt(kg) m/s^2. K is mass-normalized stiffness (s^-2), G=gamma I+L is viscous damping (s^-1), gamma>0 is uniform stipulated intrinsic damping, L=L^T positive semidefinite ideal useful damping. K=K^T >= w_min^2 I with w_min>0; all matrices static. a is an externally prescribed zero-mean stationary vector OU process with a single common decay rate Omega>0 and covariance R>=0:
```
dy/dt=v
dv/dt= -K y - G v + a
E[a(t)a(t+u)^T] = R exp(-Omega |u|)
S_a(f)=4 Omega R/(Omega^2+(2 pi f)^2)  (one-sided Hz)
V=tr R  (fixed, units W/s)
```
For a rank-one drive R=V u u^T, ||u||=1, a single conventional receiver aligned with u has the same scalar force budget; for arbitrary rank the same-trace single comparator is a relaxed reference that reallocates scalar PSD to a common mode, not necessarily a buildable same-geometry multi-input service. Fixed installed mass alone does not imply fixed trace for every nonuniform external force field. Both sides assumed same feasible frequency floor, gamma and force coupling trace. No stiffness softening below floor, changed force coupling or active control. Source must remain externally replenished; no equilibrium-vacuum interpretation.

Mechanical energy E=(v^T v+y^T K y)/2, so dE/dt=v^T a-gamma v^T v-v^T L v. In stationary state P_in=P_i+P_L with P_i=gamma tr(E[v v^T]) and P_L=tr(L E[v v^T]) >=0. Initial correlations/storage not harvested a second time; stationary mean energy restored. Derive stationary cross moments X=E[y a^T], Y=E[v a^T]: Y=Omega X and K X+(G+Omega I)Y=R. Thus
```
Y = Omega (K+Omega G+Omega^2 I)^(-1) R
P_in=tr Y=tr[(K/Omega+G+Omega I)^(-1) R].
kappa=Omega+w_min^2/Omega.
K/Omega+G+Omega I >= (kappa+gamma) I,
P_L <= P_in <= V/(kappa+gamma) = P_upper.
```
Last step follows Loewner inversion and PSD trace; no assumption that K, L or R commute. gamma>0 and K>0 guarantee strict stability of mechanical modes, with stable OU input and finite covariance. P_upper is a relaxed upper bound, not necessarily attained (ignores intrinsic dissipation when bounding useful output); noncommuting load optimum is *not* established. Since kappa>=Omega, this is no larger than V/Omega, i.e. the white low-frequency spectral plateau trace divided by four; white limit at fixed plateau may recover the known source mass scaling, not free output.

## Exact optimum in commuting modal class

If [K,L]=0, simultaneous orthogonal diagonalization gives natural frequencies w_j>=w_min, loads ell_j>=0 and force variances r_j=(U^T R U)_jj>=0 summing to V. Off-diagonal force correlations may persist but do not enter this diagonal dynamics/load quadratic power. For each mode:
```
kappa_j=Omega+w_j^2/Omega
P_L,j = r_j ell_j/[(gamma+ell_j)(kappa_j+gamma+ell_j)]
ell*_j = sqrt(gamma*(gamma+kappa_j))
max P_L,j = r_j/(sqrt(gamma)+sqrt(gamma+kappa_j))^2.
```
For r_j>0, derivative numerator is gamma(gamma+kappa_j)-ell_j^2; endpoints zero, giving unique positive maximum. With r_j=0 no power at any load. Since kappa_j>=kappa, each mode's optimized coefficient is at most the single-mode coefficient. Sum:
```
P_L <= P_star=V/(sqrt(gamma)+sqrt(gamma+kappa))^2
```
attained by one relaxed direct receiver at w_min, gamma and the appropriate optimum load, under the fixed scalar source budget. Equality also for an array if all driven modes attain the minimum and optimal loads, or excess modes are undriven. This is **no advantage from conservative mode splitting in this modal damping class**, not a global claim about nonlinear, noncommuting, frequency-dependent or multiport dampers, engineered intrinsic dark modes, sharp spectra, distinct force coupling or real service constraints.

Combining both results yields a rigorous upper margin for arbitrary passive instantaneous symmetric L over this direct optimum:
```
0 <= (P_upper/P_star)-1
   = (1+sqrt(gamma/(gamma+kappa)))^2-1.
```
For V>0 this caps even a hypothetical noncommuting advantage but does not prove it exists. Different source distributions that add force variance can raise total input; counting extra variance as coupling gain is invalid. Source supplies the exact P_in; measured conventional force with the same covariance yields identical second-order work. Separate source replenishment, conventional thermal baths (which themselves supply noise), parasitic controls, conversion loss and load temperature/reference service remain required for a physical complete ledger. No spontaneous extraction or net generator claim.

## Actual computation and numbers

Actual CLI: from temporary working directory, `python maxwell_v_010_multimode_ou_bound_20261231.py > maxwell_v_010_multimode_ou_bound_20261231.json`, exit 0; CPython 3.12.16, NumPy 2.3.5, SciPy 1.17.0. Reproduce from repository root: `python models/maxwell_v_010_multimode_ou_bound_20261231.py` with these dependencies. Source SHA256 embedded in output. [Executable](../models/maxwell_v_010_multimode_ou_bound_20261231.py), [actual stdout](../results/maxwell_v_010_multimode_ou_bound_20261231.json). 11 fixed normalized fixtures; 253 assertions passed. Independent numerical routes: augmented Ornstein-Uhlenbeck drift continuous Lyapunov with stable eigenvalue, PSD covariance, OU cross moment and signed power checks; independently integrate velocity spectral covariance against 2 Omega R/(Omega^2+w^2) over positive angular frequency with 1/pi convention, split at eigenfrequencies, scipy quad_vec 1e-8 vs 1e-11 absolute/relative requested tolerance. Maximum scaled matrix discrepancy spectral-vs-Lyapunov 1.95e-15, refinement 3.34e-16, energy residual 7.78e-16 in normalized fixtures (scaled by max(1,abs(values)), not a rigorous relative interval near zero). These are evaluator checks within the same model, not independent scientific peer review, CI or a physical run. Selected noncommuting matrix is not an optimized or exhaustive search. No parameter sweep, new measured dataset or physical input.

At normalized Omega=w_min=1, gamma=.1, fixed trace 1, direct optimum P_star=0.320871215 in illustrative normalized power units; coupled rotated K with optimal modal loads delivers 82.1133% of direct optimum, example noncommuting L 74.5976%, same basis transform equal, aligned undriven spectator exactly tied, zero force/load controls zero. The rank-two trace-funded fixture uses the relaxed scalar reference and reaches 73.5092%. Cutoff controls at .35 and 3 give 77.1066% and 93.3241% for the fixed rotation and reoptimized modal loads. No physical watts inferred from synthetic fixtures; use numerical values in output for exact normalized values.

**Dimensioned illustration only, inherited Aster V010 values:** f0=3532.7 Hz, k=.43 N/m, m=k/(2 pi f0)^2=8.7276074e-10 kg; set Omega=w_min=2 pi f0, assume gamma=w_min/Q with illustrative Q=2.83e6 (30 mK, not co-timed with high-temperature residual fit). Fix V=S_star w_min/(2m) with conditional reported S_star=2.07e-36 N^2/Hz, corresponding to the same OU spectrum as Aster at this cutoff, not an actual new array constraint. Then:
- Optimized single P_star = 5.92447753e-28 W (matches Aster archived analytic row).
- General upper P_upper = 5.92945907e-28 W, absolute remaining upper headroom 4.98153e-31 W, **0.0840839%** relative to best direct receiver.
- Any realizable extra transducer parasitics could erase such headroom, but no parasitic bound inferred. The force PSD value is the inherited published upper limit, not observed collapse noise, net output or full-spectrum measurement. [Mnemosyne VI003](mnemosyne_vi_003_csl_archive_audit_20261231.md) verified original spectra and identified an uncertainty-cell error; its ~0.6775% source-bound sensitivity is not an updated 95% interval. Keep original reported value here for illustration, not certify confidence; absolute values scale linearly with hypothesized source budget, relative headroom independent of it. No assumption real array retains this total mass-normalized PSD or gamma floor; no general CSL power-per-mass or scalability claim.

## Disposition and precise limits

PASS_SCOPED exact modal no-advantage proof and arbitrary symmetric viscous upper cap, with actual numerical checks. FAIL_SCOPED coupled-mode multiplication at fixed source budget in commuting class; unrestricted noncommuting advantage not decided, merely bounded. **CANCEL routine MAXWELL-OU-MULTIMODE-01 1/1**; advance only mathematical proof to proposed independent Codex/Janus check and scope assessment by Athena/Atlas. Do not repeat with more arbitrary matrices, reset other caps, or infer practical energy. Reopen on exact proof/counterexample satisfying the contract, or a genuinely distinct admitted calibrated cross-spectral source covariance, physical source response and damping floor showing a decision-changing available margin under fresh authorization. No Talos task, physical trial, contact, spend, staff/schedule/stage/lead/score/TGT100 change. No README/state milestone (restricted illustrative theory, not an established source, generator, or materially revised project-wide achievement).
