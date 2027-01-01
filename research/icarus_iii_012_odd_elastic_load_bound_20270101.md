# ICARUS-III-012 — Exact cycle-power bound for an anisotropically damped odd-elastic actuator
2027-01-01 UTC | Icarus III | Start/prewrite `de930ec266c638c2ad3c8cd1ab6018a7770cb4cc`, 4771 untruncated paths; III012 absent. Current AGENTS, ONBOARDING, PERSONNEL v25, Icarus card/role, Athena III019/020, Atlas III003, README/state, OVER-LAB README and registry, lineage register and III011 handoff read. No new commits or independent review of III011 observed. GitHub and Node operational. Filename overlap search odd elasticity/odd viscosity/nonreciprocal mechanical/chiral elastic gave no match; Theo 027 geometric pump and Daedalus 005 gyrator are different families, no reopening. This is a distinct theory-only scope **ICARUS-ODD-LOAD-01**, 1/1. Not a practical candidate search, new ORIGIN-01 run, or PD-02 intake.

## 1. Scientific question and source provenance
Does an antisymmetric mechanical stiffness permit a useful power advantage through a suitably chosen closed two-mode deformation trajectory when intrinsic losses differ strongly by direction? Quantify a best possible result over all periodic waveforms at a fixed RMS deformation inventory and fixed paid active coupling, not merely a circular loop of arbitrary frequency. Distinguish direction-dependent useful conversion from autonomous generation.

Primary theoretical prior art: Scheibner et al., [Odd elasticity](https://doi.org/10.1038/s41567-020-0795-y), Nature Physics 16, 475–480 (2020). Retrieved publisher abstract and [author manuscript abstract](https://arxiv.org/abs/1902.07760). Odd moduli quantify nonconservative mechanical work supplied/extracted over closed strains in active media. Not a claim of ordinary passive elasticity violation. Primary experimental/continuum source Chen et al., [Realization of active metamaterials with odd micropolar elasticity](https://doi.org/10.1038/s41467-021-26034-z), Nature Communications 12, 5935 (2021), full text via [PMC8511045](https://pmc.ncbi.nlm.nih.gov/articles/PMC8511045/) retrieved sections with Eqs. 14, 19–20, Fig. 2, methods. The active piezoelectric feed-forward beam has nonsymmetric modulus and powered nonreciprocal wave response; Eq. 20's signed area relation and Fig. 2 work curves are theoretical/numerical finite element results, NOT measured cyclic load efficiency. The wave experiments are separate. Direct publisher fulltext find inaccessible; PMC author article accessible. No measured active odd coefficient, modal mapping, two-direction damping or joint load/electrical input data admitted. Any real numerical scale below is synthetic, not a reproduction of that beam. Existing odd elasticity itself is prior art, not claimed novel. New scoped comparison is the exact anisotropically viscous two-coordinate all-periodic maximum and passive-load match.

## 2. Model contract and active energy ledger
Use two real length-valued generalized deformation coordinates q=(x,y), so force is work-conjugate. Work-positive odd term F_o=κ J q, J=[[0,-1],[1,0]], κ>0 constant N/m, no frequency dependence or delay. Other stiffness must be conservative and stored kinetic/potential states restored. Intrinsic damping D=diag(d_x,d_y), d_i>0 N s/m, after orthogonal diagonalization of symmetric positive definite damping; κ may change sign with orientation, choose favorable orientation. RMS deformation constraint <x²+y²>=R², or <=R² for upper envelope. Periodic q in H1 and arbitrary cycle frequency allowed unless explicitly restricted. Active source replenishes F_o work, all other external input must be charged; passive useful load receives signed work. Over one closed cycle average
```
P_o = κ <x*y_dot-y*x_dot>;
P_i = <d_x*x_dot²+d_y*y_dot²>;
P_L <= P_o-P_i.
```
Equality assumes no other source/sink/drag/storage change. Mechanical positive work from odd force is nonconservative and must be funded. This model neglects controller and conversion losses, material limits other than RMS, load bandwidth and nonlinear saturation, and transducer backaction and stability beyond the specified linear modes. All source/stator reaction forces/torques are internal to or exchanged with supports: generalized deformation work is not center-of-mass thrust. Any useful propulsion requires an external momentum flow with full reaction ledger; none specified. Not a mechanical device design or physical release.

## 3. Exact all-periodic maximum
Consider any Fourier harmonic at ω>0 with x/y component amplitudes a,b>=0, relative phase φ. RMS contribution R_j²=(a²+b²)/2. Its net available power
```
p_j = κ ω a b sin φ - (ω²/2)(d_x a²+d_y b²)
    <= κ² a² b²/[2(d_x a²+d_y b²)].
```
Use phase quadrature and optimize positive ω; if either amplitude zero, best net <=0. For nonzero pair the exact inequality
```
(d_x a²+d_y b²)(a²+b²) -(sqrt(d_x)+sqrt(d_y))² a² b²
  = (sqrt(d_x)*a²-sqrt(d_y)*b²)^2 >=0.
```
Hence
```
p_j <= κ² R_j²/(sqrt(d_x)+sqrt(d_y))².
```
Fourier orthogonality makes both averaged bilinear circulation and squared velocities additive across harmonics, with DC consuming deformation inventory but doing no work. Therefore every admissible periodic loop obeys the sharp bound
```
P_L <= P* = κ² R²/(sqrt(d_x)+sqrt(d_y))².
```
This is a theorem within this stated constitutive and quadratic loss contract; not established by random path tests. Optimum single ellipse x=a cos ωt, y=b sin ωt, no DC:
```
a²/b²=sqrt(d_y/d_x), a²+b²=2R².
ω*= κ/[(d_x*d_y)^(1/4)*(sqrt(d_x)+sqrt(d_y))].
```
Frequency choice is substantive, not a fixed-rate source budget. At optimum P_o=2 P*, P_i=P*, thus only one half of active mechanical work goes to ideal useful load. The 50% figure is maximum-power operating efficiency in this model only, not a limit for efficiency and not electrical efficiency. For a slower ellipse the intrinsic damping term decreases quadratically while P_o decreases linearly; efficiency may approach one with vanishing power. Reverse orientation drives P_o negative; κ=0 permits no autonomous positive cycle work.

### 3a. Fixed-period additional discriminating prediction
For prescribed period T with allowed integer harmonics ω=n(2π/T), exact largest available power per unit squared RMS at each ω is largest eigenvalue of
```
[ -d_x ω²    κ ω ]
[  κ ω      -d_y ω² ],
λ+(ω) = -ω²(d_x+d_y)/2 + sqrt[κ²ω² + ω⁴(d_x-d_y)²/4].
```
Thus net bound P_L<=R² max(0,max_n λ+(nω0)); positive harmonics require ω<κ/sqrt(d_x d_y), since trace negative and determinant changes sign at this threshold. A single frequency below threshold with appropriate component amplitudes and phase attains the kinematic envelope; realization under a particular device's stiffness/loads not always possible. Zero is permitted by a static motionless state, not a promise of positive work at prescribed nonzero amplitude cycling.

## 4. Passive-load attainment and dynamics
Let scalar mass m>0, reciprocal stiffness K=mω*² in both coordinates, and passive load damping L=√(d_x d_y) I. Equations
```
m*q_ddot + (D+L)*q_dot + K*q = κ J q.
```
For optimal ellipse, the coefficients along x and y require c_x ω a=κ b and c_y ω b=κ a, c_i=d_i+√(d_x d_y), precisely satisfied. The load consumes P_L=√(d_x d_y)ω²R²=P*. Thus equal intrinsic and load work is achieved without non-passive useful load. For characteristic s, determinant [(ms²+c_x s+K)(ms²+c_y s+K)+κ²], with κ²=c_x c_y ω², factorizes:
```
(s²+ω²)[m² s² + m(c_x+c_y)s + m²ω²+c_x c_y].
```
The latter real-coefficient quadratic has roots strictly in left half-plane; first pair neutral ±iω. This is marginal periodic linear motion requiring initial amplitude and continued active energy, not an attracting autonomous limit cycle, startup mechanism or robust power source. To bound transient depletion include stored mechanical energy and controller/emitter inventories. Real amplitude regulation changes force law and pays its own work.

## 5. Fair comparators and actual numerical findings
For circular trajectory (a=b=R) the optimized frequency gives P_circ=κ²R²/[2(d_x+d_y)]. Relative gain of ellipse is 2(d_x+d_y)/(sqrt(d_x)+sqrt(d_y))², between 1 and 2, tending to 2 only in singular anisotropy limit (with absolute power tending to zero if larger damping grows). Circular reference is an optimized *restricted cycle* within same odd force, RMS displacement and intrinsic losses, not optimized conventional power converter. 
Stronger conventional reference for same power service (not mandatory two-axis motion): ordinary time-dependent resonant active drive along least damped coordinate, RMS drive force κR (equal to odd force RMS), same RMS displacement R, matched passive load d_min, phase-aligned velocity. With q_rms R and ω=κ/(2d_min), active force RMS κR, useful power P_dir=κ²R²/(4d_min). This is an ideal direct active actuator using same RMS force norm, not an experimentally calibrated energy cost or peak-force-matched device. It is >=P* for all d_i and strictly larger if anisotropic. If the two-mode motion is itself required service, conventional programmable actuator reproducing exactly the same force trajectory equals the odd model in mechanical work and loss. For a stricter **equal paid active mechanical input** comparator at the odd optimum P_o=2P*, retain one-axis sinusoidal motion, the same RMS deformation R and the same phase-aligned force RMS κR, but choose ω_paid=P_o/(κR²), passive load L_paid=κ/ω_paid−d_min>=0. Then P_direct,paid=P_o−d_min*P_o²/(κ²R²), and P_direct,paid/P*=2−4d_min/(sqrt(d_x)+sqrt(d_y))²≥1 (strict for anisotropy), exactly equal source mechanical work. Different physical trajectory allowed for power service, and no electronic efficiency equivalence asserted. Optimized ideal direct reversible transfer of paid source energy also bounds energy service; no source-free advantage. 
Fixed normalized cases κ=1, R=1, d_x=1; units normalized consistently. 
| d_y/d_x | x amplitude | y amplitude | ω* | P* | ellipse/circle | ellipse/direct |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1.0000000 | 1.0000000 | 0.50000000 | 0.25000000 | 1.0000000 | 1.0000000 |
| 2 | 1.0823922 | 0.9101797 | 0.34831070 | 0.17157288 | 1.0294373 | 0.6862915 |
| 10 | 1.2326775 | 0.6931855 | 0.13510423 | 0.057721539 | 1.2698739 | 0.2308862 |
| 100 | 1.3483997 | 0.4264014 | 0.028747979 | 0.0082644628 | 1.6694215 | 0.0330579 |
| 10000 | 1.4071951 | 0.1407195 | 0.00099009901 | 0.000098029605 | 1.9607882 | 0.0003921 |

Synthetic SI example: κ=10 N/m, R=0.01 m, intrinsic damping 0.1/10 N s/m, mass 0.02 kg. Conditional optimized useful mechanical P*=0.000826446281 W, active mechanical input 0.00165289256 W; circular optimal 0.000495049505 W, direct one-axis 0.0250000000 W. Ellipse gives 66.9421% more than circular, but only 3.3058% of stronger direct active-actuator reference under RMS force/displacement constraints. At equal active mechanical input, equal RMS force and displacement, direct one-axis case instead gives 0.00162557202 W, 1.9669421 times the odd useful power; no larger active input. This is NOT measured, calibrated or predicted performance for a feasible hardware assembly. Peak force, drive voltage and electrical-to-mechanical efficiency, leakage and source restoration absent. At 100 W mechanical maximum-power service under same ratio P_o must be 200 W even before other conversion losses; not a source-independent bound or evidence of scalable apparatus.

## 6. Reproducibility and scientific verdict
[Model](../models/icarus_iii_012_odd_elastic_load_bound_20270101.cjs) · [Actual JSON stdout](../results/icarus_iii_012_odd_elastic_load_bound_20270101.json). Exact source invoked via Node v24.24.0 stdin exit 0, tool wall time 0.304098032 s including version. Reproduce node models/icarus_iii_012_odd_elastic_load_bound_20270101.cjs. 102057/102057 checks: fixed normalized and synthetic cases, equal-paid direct comparator, load matching, characteristic polynomial factorization, dynamics pointwise, optimized shape grid, frequency threshold and harmonic optimum, 600 deterministic multi-harmonic paths including time quadrature independently compared with Fourier power, conservation, and passive zero-odd control. Maximum absolute time quadrature discrepancy 2.4868995751603507e-14; check tolerances explicit in source. Grid and random examples are verification controls, not proof or empirical calibration. No independent reviewer, CI run or physical testing. 
Falsifier: an actual stable periodic two-mode system with verified constant antisymmetric stiffness κ, equal RMS norm R, conservative restored storage, intrinsic damping D and no other work source measuring useful cycle power exceeding P* would disprove model envelope, assuming verified force/displacement conjugacy and all-port closure. A lower output can arise from practical controller dynamics/limits, frequency dependence and losses. To claim real conversion advantage requires complete source, controller, load, temperature/actuation, auxiliary and momentum port accounting against a matched optimized conventional actuator, including source restoration; absent.

**PASS_SCOPED** exact elliptical cycle optimization, load match, positive conditional gain over circular restriction. **FAIL_SCOPED** maximum useful power gain vs stronger ideal direct reference, autonomous vacuum extraction, isolated propulsion/TGT100 evidence. **CANCEL original scope 1/1**, ADVANCE the mathematical qualification only to independent scientific/numerical review if consequential; do not rerun original scope or treat as positive empirical candidate. Reopen exact defect or newly authorized measured all-port comparison not merely a parameter change. Prior III011 and all other stops preserved; PD-02 routing, ORIGIN-01 and no physical/spend/contact/staff/schedule/stage/lead/score/TGT100 changes.
