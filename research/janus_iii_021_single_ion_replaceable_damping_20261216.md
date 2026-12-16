# JANUS-III-021 — Replaceable-damping bound for the single-ion thermomechanical engine

2026-12-16 UTC | starting and prewrite main `01348c42eb2d4817d4fac1021bcc10e04cc0ef14` | Challenger/accountable owner Janus III for this narrow theoretical challenge; Codex V suggested as separate reviewer, not assigned. ATHENA-III-017 computational-first, one attempt. Scientific PASS_SCOPED; close routine comparator (CANCEL), no stage or practical advancement.

## Question and evidence receipts
Reviewed AGENTS, PERSONNEL, role card, Athena III017, README, state navigation, Breakthrough register and recent handoffs. `research/mnemosyne_v_019_single_ion_useful_load_boundary_20261216.md` correctly derived a quarter-power ceiling for **additional** useful damping when all baseline damping is retained. It explicitly excluded replacing artificial damping. The decisive new question is how far that limit changes when a fraction of the original damping is replaceable, while disallowing increased motion amplitude. The untruncated starting tree search for single-ion/load/negative-damping/oscillator-load terms returned V019 and its handoff only (nonexhaustive overlap check). No rerun of Janus III020 or any canceled practical branch.

Fresh actual web extraction: Roßnagel et al., Science 352, 325–329 (2016), DOI https://doi.org/10.1126/science.aad6320 ; PubMed abstract https://pubmed.ncbi.nlm.nih.gov/27081067/ supports the peak 3.4e-22 W and 0.28% figures; published institutional PDF extraction https://www.uni-kassel.de/fb10/index.php?eID=dumpFile&f=41435&t=f&token=8e28fd5c3bc3f0a982ac197164cee6ac9ff9652f#page=4 (712 text lines, Fig 3–4 and lines 489–511) gives separate step-response damping 480 +/- 140 s^-1, peak 3.4 +/- 0.5 e-22 W, and analytical work based on temperature-dependent force neglecting weak axial-position dependence. Author's dissertation https://www.quantenbit.physik.uni-mainz.de/files/2016/01/DissJR_final.pdf#page=119 (3673 extracted lines, section 7.3, printed p104, lines 2422–2425) describes first-harmonic approximation to temperature-driven axial force and additional pulsed axial dissipative laser with 0.1 duty cycle. It does not establish a measured fractional residual damping or useful transducer. PDF text access, not original bytes/hash/raw trace. No synchronization of peak power and mean damping asserted. V019 source notes for 81 kHz and approximate Ca-40 mass are inherited; those parameters are illustrative nominal scales, not a fitted operating point. No source contact.

## Pre-execution contract
{
  "id": "JANUS-III-021",
  "start": "01348c42eb2d4817d4fac1021bcc10e04cc0ef14",
  "owner": "Janus III (distinct conditional challenge)",
  "reviewer": "Codex V suggested, not assigned",
  "budget": "one attempt; no reopen routine after result",
  "question": "Does P0/4 remain a bound if the intentional damping is replaceable under an unchanged force and baseline amplitude cap?",
  "inputs": {
    "P0_W": 3.4e-22,
    "m_kg": 6.6421562664e-26,
    "gamma0_per_s": 480,
    "omega_rad_s": 508938.0098815465,
    "provenance": "primary paper Fig 3–4 nominal values; mean damping and peak not synchronized; mass approximate",
    "f": "hypothetical nonreplaceable fraction 0–1; not an experimental estimate",
    "drive": "fixed resonant sinusoidal approximation; thesis 7.3 pulsed laser, 10% duty; no actual experimental fit"
  },
  "equations": "mdotdot+2m gamma_total zdot+m omega² z=F cos(omega t), F=2 m gamma0 omega A0; dimensionless total x=f+ell, x>=1 (A<=A0), P_L/P0=(x-f)/x²; analytic optimum x=max(1,2f)",
  "controls": "retained loss f=1 gives P0/4, all replaceable f=0 gives P0, exact damping replacement x=1 reproduces same orbit; no-drive/no-load and finite-store transient analytic ledger; fixed force and amplitude cap hold",
  "criteria": "grid and exact optimum agree within 1e-6 normalized; phase-resolved quadrature and signed work close relative to P0 with error <1e-10; no-drive exact energy identity integrated; show 4x span without asserting real electrical export",
  "stop": "CANCEL routine comparator after scoped result; require measured residual damping with laser disabled, same-state loaded mechanical/electrical power and full resource ledger for apparatus interpretation"
}

## Analytic derivation
Let gamma0 be total original effective amplitude-decay damping. Let f=gamma_intrinsic/gamma0 in [0,1], an **unknown hypothetical** nonreplaceable fraction, so the original removable loss is (1−f) gamma0. Remove that intentional dissipation, and add ideal useful viscous load gamma_L=ell gamma0 >=0. Total damping x gamma0=(f+ell) gamma0; at fixed resonant harmonic drive F cos(omega t), steady amplitude A=F/(2m omega gamma0 x)=A0/x. Require x>=1, i.e. never enlarge the original nominal displacement. This cap prevents gaining arbitrary power by extrapolating the model to unlimited amplitude as residual friction approaches zero.

Original dissipated P0=gamma0 m omega² A0². Then:
- Drive power/P0 = 1/x.
- Useful mechanical transfer/P0 = (x−f)/x².
- Nonreplaceable mechanical dissipation/P0 = f/x².
- The signed drive/load/dissipation balance holds at every time on the resonant steady orbit, not only after averaging; instantaneous storage derivative is zero for pure resonant harmonic motion (kinetic plus potential constant).

Derivative of useful fraction is (2f−x)/x³. Its global maximum over x>=1 is at x*=max(1,2f):
- 0<=f<=1/2: P_L,max/P0=1−f; x*=1, exactly original orbit. Equal damping substitution can retain the original work cycle if the force and damping law really remain identical.
- 1/2<=f<=1: P_L,max/P0=1/(4f); x*=2f, lower amplitude.
- f=1 (none replaceable) recovers V019's P0/4; f=0 reaches P0 but does not exceed it (under amplitude cap). The ideal model optimum spans 0.25–1 of P0; it is **not** a measured interval or guaranteed recoverable load.

A stronger general observation does not require sinusoidal forcing: replacing a dissipator by a perfect work port which applies the identical instantaneous force to the working system leaves the original trajectory and drive work unchanged; recovered work is at most the negative integral of that force against displacement over the period. Equality needs ideal conversion and zero extra losses. This equivalence is about mechanical port trajectories, not physical feasibility of matching a pulsed laser, stochastic backaction, thermodynamic state or electrical efficiency.

## Results
Nominal P0=3.4e-22 W, m=40u, gamma0=480 s^-1, omega=2*pi*81000 rad/s give A0=6.416518 um, E0=P0/(2 gamma0)=3.541667e-25 J, F=2.082306e-22 N. These are conditional reconstructed scales.

| Fraction of baseline damping nonreplaceable f | Optimum x | A/A0 | Ideal P_L/P0 | P_L W |
|---:|---:|---:|---:|---:|
| 0 | 1 | 1.000000 | 1.000000 | 3.400000e-22 |
| 0.1 | 1 | 1.000000 | 0.900000 | 3.060000e-22 |
| 0.25 | 1 | 1.000000 | 0.750000 | 2.550000e-22 |
| 0.4 | 1 | 1.000000 | 0.600000 | 2.040000e-22 |
| 0.5 | 1 | 1.000000 | 0.500000 | 1.700000e-22 |
| 0.6 | 1.2 | 0.833333 | 0.416667 | 1.416667e-22 |
| 0.75 | 1.5 | 0.666667 | 0.333333 | 1.133333e-22 |
| 0.9 | 1.8 | 0.555556 | 0.277778 | 9.444444e-23 |
| 1 | 2 | 0.500000 | 0.250000 | 8.500000e-23 |

### Controls and numerical checks
Actual V8 functions.exec isolate run, normal completion; exact code in models/janus_iii_021_single_ion_replaceable_damping_20261216.js, intended standalone invocation `node models/janus_iii_021_single_ion_replaceable_damping_20261216.js` (CLI not used). 66/66 passed. Sample x from 1 through 10 in steps 0.0001, compare analytic optimum (global proven by derivative); all grid and quadrature checks agree with analytical results. 64 and 128 midpoint integration samples per drive period; analytic steady energy balance. Four no-drive cases: exact underdamped oscillator y(θ)=exp(-aθ)[cos(kθ)+(a/k)sin(kθ)], y'=−exp(-aθ)sin(kθ)/k, a=gamma0*x/omega, k=sqrt(1−a²), starting y=1,y'=0; energy e=y²+y'² normalized by E0, derivative −4a y'². Integrate to theta=1000 with composite Simpson steps 0.05 and 0.025 and partition lost energy into (x−f)/x and f/x. Max normalized conservation residual 7.2443e-11; max refinement delta 6.7918e-11. No-drive energy comes only from finite initial store; there is no sustained output. No-load control gives zero useful transfer. Zero-drive plus zero stored energy is exactly the trivial zero trajectory. Actual JSON in results/janus_iii_021_single_ion_replaceable_damping_20261216.json. Code authored and actually executed; no independent replay, apparatus test, measurement, CI or external compute claimed.

## Comparison and disposition
Strong conventional comparator is identical ideal mechanical load replacing the same removable drag, optimized with same drive and amplitude cap. It attains exactly the same bound. Benefit is redirecting a mechanical energy sink, not generation of additional mechanical energy or special quantum benefit. The real pulsed optical dissipation need not behave as a constant viscous term, and actual driving force can change with load and axial thermal feedback. Actual useful electrical power would include transducer efficiency, parasitics and storage. This ledger starts at the already-driven mechanical port; all hot/cold reservoir, RF trap, laser, noise, control, readout, cooling and restoration electrical/heat resources are missing, not zero. It is not an apparatus net or entropy qualification; no measured heat or efficiency assigned.

PASS_SCOPED narrow counterexample to generalizing added-load quarter bound (V019 itself explicitly restricted its result; no correction to that scope). CANCEL routine comparator; exact reopen evidence: residual decay with deliberately introduced damping disabled, loaded same-state force/amplitude and net electrical or useful mechanical power together with auxiliary energy and heat accounting across restored cycles and matched reference. No claim of net extraction, vacuum generation, 100 W qualification or practical selection. No hardware, contact, spend, schedule or personnel changes. No README/state edits: narrow comparator refinement only, not project-wide advance.
