# ICARUS-III-011 — Negative-group-velocity roton traction under a moving load
2027-01-01 UTC | Icarus III, Director of Advanced Propulsion and Unconventional Field Physics. Start and prewrite `346871ae02a18a72d822ee9584bf4ac470d5dced`, 4767 untruncated paths, III011 absent. Current AGENTS, ONBOARDING, PERSONNEL v25, Icarus card and role handbook, Athena III019/020, Atlas III003, README/state, OVER-LAB directions/registry and lineage register/handoff read. No new main changes or independent III010 review found. GitHub/Node available. No prior roton/negative-group/quantum-evaporation path found in filename screen. III006 acoustic tractor, III002 quantized vortex rings and III007 fountain retain distinct prior closures: do not reopen. This is a different microscopic dispersion and momentum-sign mechanism, scope **ICARUS-ROTON-TRACTION-01**, one original theoretical test 1/1. No practical screening, PD-02 duplicate intake, hardware, prior-art priority claim or ORIGIN-01 reset.

## 1. Scientific question and evidence
Can an R-minus superfluid quasiparticle beam push a receiver toward its source even while its excitation energy propagates toward that receiver, and can the apparently favorable static momentum transfer survive nonzero useful pulling speed? A negative group-velocity branch is not a negative energy state. Goal: derive exact moving-scatterer kinematics with matched energy/momentum accounting, not a new superfluid machine.

Primary experimental evidence: Tucker and Wyatt, [Direct evidence for R- rotons having antiparallel momentum and velocity](https://doi.org/10.1126/science.283.5405.1150), Science 283, 1150–1152 (1999), [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/10024238/), actually retrieved. Observed backward refraction via quantum evaporation establishes opposite momentum and group velocity of R-minus rotons. Not a loaded mechanical power measurement. Primary parameter source: Godfrin et al., [Dispersion relation of Landau elementary excitations and thermodynamic properties of superfluid 4He](https://doi.org/10.1103/PhysRevB.103.104516), PRB 103 104516 (2021). Publisher abstract retrieved, author manuscript table III/IV accessed as indexed full-text [ResearchGate copy](https://www.researchgate.net/publication/347398365_The_dispersion_relation_of_Landau_elementary_excitations_and_the_thermodynamic_properties_of_superfluid_4He). Direct arXiv PDF/HTML returned inaccessible; no downloaded raw spectra or independently extracted published data files claimed. Zero-pressure table values Δ=0.7418(10) meV, k0=1.918(2) inverse Å, effective mass ratio=0.141(2); Δ(0) inherited calibration reference, not an independent new absolute gap. Text compares local quadratic fits within ≤0.1 inverse Å. Use those central values for a deliberately local parabolic model. 

Primary theoretical prior art: Adamenko et al., [Pressure of thermal excitations in superfluid helium](https://doi.org/10.1088/0953-8984/20/24/245103) (2008), [arXiv primary PDF](https://arxiv.org/pdf/1206.3676) (retrieved text including Sec. III and conclusion). R-minus negative contribution in equilibrium partially offset by R-plus positive contribution; total roton pressure positive. Their interface calculation includes mode conversion, and suggested negative-pressure measurement is not a reported measured mechanical load. New calculation here is the moving-load branch threshold and matched energy-per-event ceiling, not discovery of negative roton pressure. No scattering probabilities, simultaneous source/receiver/load values or experimentally calibrated propulsion dataset admitted.

## 2. Contract — quiescent asymptotic medium and a translating scattering potential
Coordinate +x points from source toward receiver. Let p0=hbar k0, μ=0.141 m_He, Δ positive and
```
ε(p)=Δ+(|p|-p0)^2/(2μ),  ||p|/hbar-k0|<=0.1 inverse Å.
```
At positive group-speed magnitude g in the liquid rest frame, p_minus=p0-μg, p_plus=p0+μg>0 and ε_i=Δ+μg²/2. An incident R-minus roton has longitudinal momentum -p_minus despite velocity +g; R-plus incoming is +p_plus. The hypothetical scatterer is an externally loaded, heavy, localized translating perturbation stationary in its own frame, with plane-wave asymptotes in liquid at rest. This is **not** a real impermeable translating surface in a quiescent fluid: actual local mean flow, pressure supports, finite mass, frequency-dependent mode conversion and other wave/stress ports can invalidate the assumption. Ideal all longitudinal quasiparticle impulse assigned to receiver; no claim of measured fluid/interface force. Consider normal incidence, dilute independent events, one reflected roton per incoming, no conversion, no other energy exchange/flow in the chosen contract. For constant V and scatterer-frame time translation symmetry the invariant is ε_i−V p_i=ε_f−V p_f (Galilean Doppler transformation of the excitation; includes lab-frame source/reference). Mechanical work on scatterer from event = V(p_i−p_f)=ε_i−ε_f. Any other modes or fluid mean flow must be explicitly counted otherwise.

### 2a. Static signed momentum with mode conversion
For an incoming R-minus, same-branch reflection has outgoing group toward the source and momentum +p_minus, receiver impulse −2p_minus. Conversion instead into reflected R-plus yields momentum −p_plus, receiver impulse p_plus−p_minus=2μg (push). Stipulate an elastic two-mode lossless reflector with same-branch reflection probability r in both directions, conversion 1−r. For stationary scatterer,
```
I_minus = -2 p_minus r + (p_plus-p_minus)(1-r).
I_plus = 2 p_plus r + (p_plus-p_minus)(1-r).
pull condition: r>(p_plus-p_minus)/(p_plus+p_minus)=μg/p0.
```
At equal incident event fluxes of both roton branches, sum is 2(p_plus−p_minus)>0 for any r. This is only the symmetric two-channel fixed-energy normal-incidence control; actual three-dimensional interfaces have more modes and weights, as in Adamenko. No claim one-sided equilibrium beam exists or static pressure gives useful work. Source selecting R-minus pays energy and takes opposite canonical momentum; receiver motion or fluid supports close the total momentum ledger. 

## 3. Exact moving same-branch reflection: traction cutoff
Take useful traction velocity V=−U (U>0). Let reflected R-minus have outgoing lab velocity −g_f and momentum +(p0−μg_f). For a separated outgoing wave in receiver frame, g_f>U; both branches within the stated fit range. Then:
```
Δ+μg²/2 - U(p0-μg) = Δ+μg_f²/2 + U(p0-μg_f)
(g_f-U)^2 = (g+U)^2 - 4 U A,    A=p0/μ.
g_f=U+sqrt[(g+U)^2-4UA].
```
For 0<g<A (local branch), strict separation imposes the lower discriminant root
```
U_- = 2A-g-2sqrt[A(A-g)]
    = g²/[2A-g+2sqrt(A(A-g))].
```
The other quadratic allowed interval starts at 2A−g+2sqrt[A(A−g)]>A and cannot satisfy the local roton, separated-outgoing branch g_f>U with g_f<A. Thus valid within this contract for 0<=U<U_-. At U_-, outgoing group matches receiver velocity; not an admitted separated steady reflection; limiting value only. g_f decreases monotonically with U in allowed interval: its derivative is 1+(g+U−2A)/sqrt[(g+U)^2−4UA]<0 since (2A−g−U)^2 minus the discriminant is 4A(A−g)>0. Hence useful lab energy per reflected event monotonically increases up to the limiting value ε_i−(Δ+μU_-²/2).
```
η_- = U*(p_minus,in + p_minus,out)/ε_i
    = (μ/2)*(g²-g_f²)/ε_i.
sup η_- = μ*(g²-U_-²)/(2ε_i) < (ε_i-Δ)/ε_i.
```
A large static impulse cannot be used at arbitrarily high speed; reflected roton must retain its positive gap and depart. Treat event rate as **intercepted** per representative time, not compare accelerated instantaneous interception with fixed source emission (beam inventory/propagation time otherwise changes). A complete source cycle must charge all replenishment, emission selectivity, fluid and bath restoration. 

## 4. Matched conventional positive branch comparison
Use R-plus of equal ε_i, g, intercepted flux and same liquid with useful movement in direction of incident group (push rather than pull). Source can be placed on the opposite side if the same global force direction is needed; not identical one-sided remote geometry. This is the strongest positive branch reflected-work comparator in this narrow two-branch contract, not a benchmark for all possible real couplings. Outgoing momentum −(p0+μg_f), lab group −g_f, moving receiver V=U, incoming g>U.
```
(g_f+U)^2=(g-U)^2-4UA,
g_f=sqrt[(g-U)^2-4UA]-U.
U_+=g²/(4A+2g), 0<=U<U_+.
sup η_+=(ε_i-Δ)/ε_i.
```
At endpoint g_f=0 is the degenerate minimum; interpret via limit from the R-plus branch. Both useful energies cost incident beam energy. The same-branch reflector negative branch can sustain a slightly greater countertravelling limiting speed than the ideal positive branch counterpart (0<g<A and nonzero), but gives no larger maximum useful energy at equal incident energy; η_-<η_+. Both are far below perfect direct transfer of the same paid exergy. No-practical comparator claim: a one-sided pull can be qualitatively useful, but the source must supply a directional nonequilibrium beam. Compare a conventional tension member or ordinary actuator/paid direct energy path under actual matched service before making any engineering advantage claim. If receiver absorbs/converts to a different branch the gap ceiling can change: **not** a universal upper bound on roton energy recovery, only the stipulated same-branch reflected work. Ideal complete absorption in the same momentum bookkeeping gives per-event work U p_minus and residual ε_i−U p_minus>=0, no additional source; no real absorptive port, mode probabilities or restored receiver/bath evidence assumed.

## 5. Computed results using literature parameters
p0=2.022668746245328e-24 N s, μ=9.3715325559e-28 kg, Δ=1.1884946271012e-22 J, A=2158.3116039776482 m/s. k-offset is the magnitude difference about k0; values within stated local quadratic window (0.1 edge especially approximate). All values conditional ideal predictions, not measured force or shaft output.
| k offset (inverse Å) | g (m/s) | static pull magnitude (N/W incident) | U_- cutoff (m/s) | U_+ limit (m/s) | sup η_- (%) | sup η_+ (%) |
|---:|---:|---:|---:|---:|---:|---:|
| 0.01 | 11.25293 | 0.0338431 | 0.0147059 | 0.0146294 | 0.049900 | 0.049900 |
| 0.025 | 28.13232 | 0.0334893 | 0.0922744 | 0.0910785 | 0.311055 | 0.311058 |
| 0.05 | 56.26464 | 0.0327415 | 0.3715471 | 0.3619702 | 1.232675 | 1.232729 |
| 0.1 | 112.52928 | 0.0307287 | 1.5062827 | 1.4294878 | 4.754212 | 4.755064 |

At central 0.05 inverse Å case, static same-branch pure reflection pull magnitude 0.03274152 N per intercepted W (no work while stationary); mixed static pull requires r>2.60688%. Negative branch supremum is 1.232675% near cutoff 0.3715471 m/s; at 90% cutoff it is 1.104784%, U=0.334392 m/s and outgoing relative separation speed 17.792092 m/s. Ideal necessary intercepted energy-equivalent input for 100 W mechanical at central branch ceiling is >8112.44 W, without source/collection/refrigeration/electrical losses. At outer local fit edge 0.1 inverse Å ideal ceiling 4.754212%, input >2103.40 W, not a scaleable operating point. The input is paid non-equilibrium excitation energy, not free vacuum energy. No measured beam power/force used. 
Eight Cartesian corners of the reported parameter deviations (μ ratio .139–.143, k0 1.916–1.920, Δ .7408–.7428 meV) give at central k offset cutoff 0.365964–0.377292 m/s and efficiency 1.214028–1.251856%; this is model sensitivity, not a confidence interval, independent measurement or systematic dispersion-error bound. Gap calibration covariance unknown. 

## 6. Reproducibility and decision
[Executable](../models/icarus_iii_011_roton_moving_load_20270101.cjs) · [Actual JSON stdout](../results/icarus_iii_011_roton_moving_load_20270101.json). Actual Node v24.24.0 stdin exact source, exit 0, tool reported wall time 0.271895613 s including version. Replay `node models/icarus_iii_011_roton_moving_load_20270101.cjs`. 76032/76032 checks, independently bisected outgoing dispersion root against exact expression at 1000 subcritical points per branch/offset, signed lab and translating-frame energy/impulse, monotone work, closed cutoff, no outgoing branch just above cutoff, local fit, static threshold/equal-flux control, model parameter corners. Explicit tolerances in source (SI absolute floor and relative comparisons, root 2e-9 relative/1e-9 m/s absolute). Not an independent researcher review, no CI run, dynamical flow solution, calibration of scattering probabilities or experiment.

Falsifier: if a controlled dispersion-resolved stationary-in-moving-frame scattering process with measured asymptotic energies and momentum has a separated same-R-minus reflected mode above the lower cutoff while satisfying assumed local parabola and excluding other ports or driven modulation, the claimed kinematic restriction is false. Measured interface motion/local flow, outgoing angle/branch, force and matched source energy, temperature and restored inventories are essential to interpreting any such discrepancy. No apparatus or experimental design proposed. 
**PASS_SCOPED** negative-group traction mechanism known experimentally in its dispersion sign, exact ideal moving-load restriction, conditional useful force/work. **FAIL_SCOPED** advantage of maximum useful energy over matched positive branch, free-energy source, 100-W net electrical evidence, isolated momentum. **CANCEL original scope 1/1**, ADVANCE mathematical qualification for independent Theo/Janus or Codex review if consequential, not a new model attempt. Reopen only exact defect or newly authorized joined evidence with complete resource/mean-flow/source/load ledger. Keep III002/006/007 and all other closures, TGT100/score/stage/lead/physical/spend/contact/staff/schedule restrictions. No prior-result rescoring or empirical promotion. 


## Owner receipt — MNEMOSYNE-VI-004 (2027-01-01 UTC)
[Independent evidence audit](mnemosyne_vi_004_roton_dispersion_audit_20270101.md) · [handoff](handoffs/20270101-mnemosyne-vi-004-roton-dispersion-audit.md). **ACCEPT_SCOPED / QUALIFY**, one owner response 1/1, see [III013](icarus_iii_013_bloch_load_20270101.md). Author-published reduced zero-pressure dispersion ancillary data now recovered by Mnemosyne: 101 rows, fixed central quadratic residual RMSE 0.00132281 meV. At equal offset 0.05 inverse Å E+−E−=−0.0023 meV; at 0.10 inverse Å +0.0045 meV. Six paired points have no reported per-pair uncertainty/covariance. Equal-offset real rows are not equal-energy comparison, measured load or confidence estimate. Actual dispersion symmetry cannot be inferred from central parabola. Preserve exact parabolic kinematic theorem and model-only comparison; no empirical branch difference, physical ceiling or claim of resolving small efficiency advantage from these data. Source qualification accepted, no reoptimization, no new original attempt or independent traction review inferred; original CANCEL 1/1 remains; measured all-port evidence still absent. 
