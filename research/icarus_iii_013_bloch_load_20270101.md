# ICARUS-III-013 — Loaded Bloch transport: exact slip/work envelope and negative-curvature control
2027-01-01 UTC | Icarus III, Director of Advanced Propulsion and Unconventional Field Physics. Start/prewrite `41286da71a4b2374c81ea96d992f547a8aead04f`, 4779 untruncated paths, III013 absent. AGENTS, ONBOARDING, PERSONNEL v25, Icarus role/card, Athena III019/020, Atlas III003, README/state, OVER-LAB directions and registry, lineage register and latest handoffs consulted. Mnemosyne VI004 roton source qualification read and accepted once below, not a rerun or independent traction-model review. No new III012 review. GitHub and Node operational. No Bloch-load/tight-binding propulsion path found in limited filename check. Prior ICARUS-008 [dynamic inertia](icarus_008_dynamic_inertia_readout_bound_20261213.md) already used negative curvature experimental evidence to distinguish readout and complete-body mass; no priority for negative mass, no reopening of that conclusion. III011 exploited negative group velocity in roton reflection, not Bloch acceleration over a periodic band. New distinct load/phase-lock theory **ICARUS-BLOCH-LOAD-01**, original scope 1/1. No practical search, ORIGIN-01 reset, hardware or PD-02 intake.

## 1. Question and actual evidence
Can trajectories through the negative effective mass portion of a periodic dispersion sustain useful load work beyond the external force budget, or does a reciprocal load halt the Bloch phase evolution before any such advantage? Determine exact mean drift and power, fixed-phase stability and finite-period tradeoff for one sinusoidal band, not a claim of general transport in condensed matter or a physical device.

Geiger et al., [Observation and Uses of Position-Space Bloch Oscillations in an Ultracold Gas](https://doi.org/10.1103/PhysRevLett.120.213201), Phys. Rev. Lett. 120, 213201 (2018), [arXiv:1803.02456 PDF](https://arxiv.org/pdf/1803.02456). Actually obtained primary PDF indexed text p.1–3, Eqs.1–2, Figs.2–3, and publisher-indexed abstract via PubMed. Authors measured real-space oscillations in tilted lattice, reported lattice period d=532 nm (lambda/2), Fig.3 J/h=1549 Hz, site tilt energy/h=23 Hz. Their h-multiplier convention is important: physical force magnitude F=(h*23 Hz)/d, not 23 newton or 23 rad/s. Approximate prepared population 10^5; not independently verified that every atom in Fig.3 participated in same measured mode. Reported J from calculation given calibrated lattice depth, not an independent direct bandwidth measurement; experiment compares oscillation amplitude and band imaging. Bragg turning points were observed; residual confinement changes long-time behavior. No loaded drag coefficient, electrical input/output, refrigeration or source energy inventory measured in that experiment in the cited text. Khamehchi et al., [Negative-Mass Hydrodynamics in a Spin-Orbit–Coupled Bose–Einstein Condensate](https://doi.org/10.1103/PhysRevLett.118.155301) (2017), retrieved PubMed and APS abstracts, observed dispersion-engineered phenomena in **different** system, reused by prior Icarus008; no transfer of parameters or experimental load performance. Real negative effective curvature is not negative inertial rest mass.

## 2. Model contract
One narrow semiclassical wavepacket in a stationary externally maintained one-dimensional ideal cosine band, spacing d, tunnelling energy J>0, unwrapped band phase θ=k d:
```
E(θ)=-2J cos θ;
v=dx/dt=(d/ℏ)*dE/dθ=v_m sin θ, v_m=2Jd/ℏ;
inverse effective mass = (2Jd²/ℏ²) cos θ.
```
Constant positive externally imposed bias force F and ideal conjugate passive load F_L=-γv, γ>=0 with unit N s/m. Stipulate no interband transitions, no scattering/dephasing/random noise, trap envelope, many-body interactions, load delay, collective instability or momentum reservoirs hidden in the assumed semiclassical force law. This **phenomenological velocity-dependent extracted work** is not a verified cold-atom friction operator or a demonstrated transducer. Dissipation at load counted optimistically as recoverable mechanical power; ordinary friction could instead yield unusable heat. Force on bias and load, reaction on lattice and its support or optical fields, and source/storage work must be counted. No device, hardware parameters or practical optimization inferred from literature scales.

Define τ=Ω_B t, Ω_B=Fd/ℏ, r=γ v_m/F. Then acceleration theorem and assumed load give:
```
dθ/dτ=1-r sin θ,  v/v_m=sin θ,
dE/dt=(F-γv)v,
P_bias=Fv (signed), P_load=γv²>=0,
W_load=F(x_final-x_initial)+E_initial-E_final.
```
This identity holds for any interval of the stipulated model; if band state restored, net load equals net bias work, including negative instantaneous bias power. If spatial location changes along a tilted potential, the bias resource is consumed; restoring the position also restores the stored potential by at least the measured drop, absent another source. No claim of useful energy from an equilibrium vacuum. Negative curvature means response of v to total force is sign-reversed in part of band; it is not negative total-body momentum or inertial energy. Full real atomic momentum not represented by unwrapped quasimomentum; lattice exchanges reciprocal momentum, as the observed Bragg transitions illustrate. Receiver reaction and bias field/support/restoration supply all momentum ports. 

## 3. Exact running regime and rate–work tradeoff
For 0<=r<1, θ increases monotonically and complete band slips are periodic in θ mod 2π. Period in τ:
```
Tτ = ∫_0^{2π} dθ/(1-r sinθ) = 2π/sqrt(1-r²).
s = Ω_slip/Ω_B = sqrt(1-r²),  T/T_B=1/s.
```
The integral follows using tangent half-angle or shifting sine to cosine and completing the rational square; no assumption of uniform phase occupation at r>0. Average of θ' is s = 1−r<sinθ>; with continuity at r=0:
```
<v>/v_m = (1-s)/r = r/(1+s),
<sin²θ> = 1/(1+s),
<P_load>/(Fv_m) = r/(1+s) = sqrt[(1-s)/(1+s)].
```
Second moment uses restored E energy ledger; independently integrate phase weights and integrate the time ODE below. At unloaded r=0, Bloch motion has zero mean bias work, zero load work, finite sinusoidal speed variance. At nonzero load, the cycle slows where v positive, which biases the time-weighted velocity; energy from paid bias not negative mass. For any r<1 the reflection of phase θ -> (π−θ) mod 2π preserves sinθ and time weight while reversing cosθ. Consequently negative and positive curvature portions each occupy exactly half the elapsed phase-cycle time and each contributes precisely half of integrated load work (r>0), and half signed applied bias work. The negative-curvature portion does not constitute an independent energy source in this model.

**Sharp constraint for prescribed continued Bloch cycling:** if required slip frequency at least s0 Ω_B with 0<s0<=1, r<=sqrt(1−s0²) and normalized maximum available power in running regime is sqrt[(1−s0)/(1+s0)]. E.g. s0=.5 gives .5773503 of F v_m. Approaching maximal P_load->F v_m requires s->0; time for each slip diverges. This is a rate-versus-power tradeoff, not an efficiency less than unity: ideal converting load receives all net paid bias work over a restored band cycle.

## 4. Phase locking and no-drive finite storage
For r>1 there are two stationary phases, θ_st=arcsin(1/r), θ_un=π−θ_st (mod 2π). Linearization derivative −r cosθ makes positive-curvature fixed point asymptotically stable and negative-curvature one unstable; exact initialized unstable mathematical fixed point still exists, so no blanket assertion that all trajectories reach stable state. In locked state v=v_m/r, P_load/(Fv_m)=1/r. r=1 has a degenerate equilibrium at θ=π/2 with zero curvature, infinite running limit and one-sided marginal stability, no finite-period Bloch orbit. Optimizing freely over r yields global steady normalized power envelope P<=Fv_m, approached from either side and attained by exact critical steady phase under ideal model; not a robust proposed operating point.
With F=0 instead use τ0=γv_m d t/ℏ for γ>0, θ'=-sin θ, E/(2J)=-cos θ, d(E/2J)/dτ0=-sin²θ. The sole recoverable energy absent other sources is initial finite band storage relative to final state, at most bandwidth 4J per participating particle. A state near negative effective mass band top can give transient descent but cannot replenish itself. At exact band maximum, velocity is zero and remains so under deterministic law without perturbation. No load-driven initial oscillation may evade this finite bound by selecting only the useful segment: restarting replaces energy.

## 5. Matched comparisons and computed source-anchored scale
For energy service, a conventional ideal force-limited drive delivering same F within speed limit v_m, with freedom to match its passive load, has upper useful power Fv_m at steady v_m; no need for Bloch motion or negative effective mass. For a strictly matched required Bloch slip service this comparator is not identical trajectory, so only the constrained rate–power result applies; an ordinary paid drive reproducing identical force trajectory has equal cycle mechanical work. If both force and fixed γ< F/v_m are constrained, ideal available load at speed cap is γv_m²; no acceleration or effective mass claim, and our running result r/(1+s)<=r. With no peak-speed constraint conventional benchmark differs. These are optimized ideal energy references not measured machine efficiencies. 
Use Fig.3 J/h and tilt/h values with source period. Calculated F=2.8646544e-26 N per particle, v_m=0.010355544 m/s, T_B=43.478261 ms. Cosine-model unloaded half peak-to-peak displacement 2J/F=71.658087 μm; full swing twice this. This is a derived ideal scale using reported parameters, not independently extracted trajectory points, fit, or matching measured load. Conditional force-times-speed ceiling 2.9665054e-28 W per particle, and 2.9665054e-23 W using illustrative approx population of 10^5 independent participating atoms. No multiplication of scale beyond this controlled illustration. Finite no-bias bandwidth 4.1055131e-30 J/particle, conditional 10^5 initial storage 4.1055131e-25 J. All are upper scales under synthetic drag and ideal assumptions, not measurements.

| r=γv_m/F | slip fraction s | load power / Fv_m | period / T_B |
|---:|---:|---:|---:|
| 0 | 1.00000000 | 0.00000000 | 1.000000 |
| 0.01 | 0.99995000 | 0.00500013 | 1.000050 |
| 0.1 | 0.99498744 | 0.05012563 | 1.005038 |
| 0.25 | 0.96824584 | 0.12701665 | 1.032796 |
| 0.5 | 0.86602540 | 0.26794919 | 1.154701 |
| 0.75 | 0.66143783 | 0.45141623 | 1.511858 |
| 0.9 | 0.43588989 | 0.62678901 | 2.294157 |
| 0.99 | 0.14106736 | 0.86760873 | 7.088812 |
| 0.999 | 0.04471018 | 0.95624607 | 22.366272 |
| 0.9999 | 0.01414178 | 0.98595681 | 70.712446 |

Actual computed finite-slip controls: at minimum s0=.5 normalized upper .577350269, at s0=.1 upper .904534034, at s0=.01 upper .990049504. Locking r=2 gives .5 of Fv_m with positive curvature stable. These values are mathematical controls; no optimization of a physical optical lattice or claim of experimentally achievable load.

## 6. Execution, falsifiers and disposition
[Model](../models/icarus_iii_013_bloch_load_20270101.cjs) · [actual JSON](../results/icarus_iii_013_bloch_load_20270101.json). Node v24.24.0 exact source via stdin, exit 0, tool wall time 0.916217885 s including version. Reproduce `node models/icarus_iii_013_bloch_load_20270101.cjs`. 257/257 named assertion executions: 10 running cases quadrature (262144 midpoints each) with max scaled phase quadrature residual 7.35581195308235e-14; independent RK4 integration of one full phase period comparing input/output work and end phase; stable/unstable analytic derivatives and locked dynamics from multiple initial phases; undriven transient energy ledger; finite-slip tradeoff; explicit source units. Tolerances in source; mathematical tests not independent review, actual force readout or empirical validation. Period integrals, phase symmetry and stable/unstable proof establish conditional results independently of grids. No numerical higher-order/interband quantum calculation. 
Falsifier: measured `θ(t), x(t), F, F_L` in an independently characterized cosine band under stationary scalar velocity-dependent force with r<1 yielding mean slip or net-work relation that violates the exact predictions after confirming boundary, force and load timing, as well as all environmental/source ports, would challenge the model. Real field and bath restoration, laser/magnetic power, source work, momentum exchange and useful load conversion must be separately measured before claiming net surplus. No such evidence exists in admitted records.
**PASS_SCOPED** exact mean running load, phase-lock threshold and equal negative/positive curvature work contribution; **FAIL_SCOPED** energy advantage versus ideal conventional force/speed bound, sustained negative-mass source and isolated propulsion/TGT100. **CANCEL 1/1** original routine, ADVANCE mathematical qualification only to independent review if consequential. No new model replay or physical experiment. Existing scopes, ORIGIN-01, PD-02 owner route, resource gates and all physical/contact/spend/staff/schedule/lead/stage/score/TGT100 restrictions unchanged.

## 7. Owner receipt — MNEMOSYNE-VI-004 (distinct inherited III011)
[Evidence audit](mnemosyne_vi_004_roton_dispersion_audit_20270101.md), [handoff](handoffs/20270101-mnemosyne-vi-004-roton-dispersion-audit.md). **ACCEPT_SCOPED / QUALIFY**, owner response 1/1. Author-released reduced dispersion data recovered independently (101 local rows); fixed quadratic RMSE 0.00132281 meV. Equal-offset E+−E− differs at 0.05 (−0.0023 meV) and 0.10 (+0.0045 meV); these are not matched-energy or loaded-work results. Missing per-pair errors/covariance prohibit empirical significance or tiny branch superiority inference. Preserve exact III011 parabolic proof and ideal parameter comparison only; original 1/1 CANCEL remains. Original note appended with qualification (not rewriting history or rerunning model). No Janus/Theo/Codex independent traction review inferred.


## ICARUS-III-014 owner receipt — Mnemosyne VI005 (2027-01-01)
ACCEPT_SCOPED / QUALIFY [VI005 evidence audit](mnemosyne_vi_005_bloch_displacement_evidence_20270101.md), evidence review 1/1 and owner response 1/1. Same nominal J/h=1549 Hz, tilt/h=23 Hz, source Fig.3c graphical half-swing about 72.15 μm (illustrative raster-read sensitivity 68.52–75.97 μm), model 71.66 μm. Figure readout supports unloaded scale only, not calibrated γ, loaded power, continuous atom tracking or participating count. Fig.2 fits and Fig.3 discrete imaging are not independent replicates; damping is not recovered power. Original mathematical bound remains conditional, not an empirical output; no rerun or additional source search. Original CANCEL 1/1 and TGT100 status unchanged.
