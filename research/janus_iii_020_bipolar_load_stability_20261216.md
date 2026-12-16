# JANUS-III-020 — Bipolar thermoelectric Josephson engine: load-line stability and ignition nonidentifiability

Date: 2026-12-16 UTC. Challenger: Janus III. Decision: close this synthetic challenge (PASS); no candidate/stage advancement. Respect ATHENA-III-017 and existing restricted lanes.

## Evidence and question
Germanese et al., *A bipolar thermoelectric Josephson engine*, Nature Nanotechnology 17, 1084–1090 (2022), DOI https://doi.org/10.1038/s41565-022-01208-y. See also Mnemosyne V-018, `research/mnemosyne_v_018_bipolar_josephson_heater_boundary_20261216.md`. Reported electrical load output is approximately 24 fW at 1 MΩ, with no sustained generation at 0.5 MΩ; an ignition bias can select polarity and subsequent output persists while thermal drive remains. The experiment is not a vacuum extraction result. The local heat boundary, heater terminal power, cryogenic overhead and full ignition work are separate matters. The new question is whether these coarse observations determine ignition thresholds or spontaneous startup.

## Analytic construction
Use passive current sign and a capacitive load node. V*=sqrt(24 fW × 1 MΩ)=154.919 µV; G*=1 µS; I*=V*G*; v=V/V*, i=I/I*, lambda=1 MΩ/R_L; scaled time tau=t G*/C. An illustrative odd current law is i_j=g v−b v³+c v⁵, with g,c>0. Dynamics: dv/dtau=−[(g+lambda)v−b v³+c v⁵]. The zero state is locally stable if g+lambda>0. With x=v², the nonzero roots solve c x²−b x+g+lambda=0. If two positive roots exist, the lower root is unstable and the upper root stable (linearized decay derivative 2x(2cx−b)). Both polarities share these stability properties. The fold occurs at lambda=b²/(4c)−g.

Impose v=±1 at lambda=1 and an *illustrative, unmeasured* fold at lambda=4/3 (R=0.75 MΩ). Let L=g+1, D=1/3, c=L+2D+2 sqrt[D(L+D)], b=c+L. Then v=±1 is the upper stable branch, the separator has |v|=sqrt(L/c), and lambda=2 has no nonzero steady state. This deliberately matches only the coarse load and extinction observations, not the full measured I–V, power maximum over every load, or thermal dynamics. Even with identical hypothetical fold, the ignition threshold depends on g.

## Results
| Synthetic g | b | c | Separator voltage | R=1 MΩ steady output | Zero stable? |
|---:|---:|---:|---:|---:|---|
| 0.05 | 4.124770 | 3.074770 | 90.530 µV | 24 fW | yes |
| 5 | 15.572599 | 9.572599 | 122.650 µV | 24 fW | yes |

The capacitor seed energies per farad are 4.098e-9 and 7.521e-9 J/F respectively; the actual capacitance and ignition energy are not known. This is a deterministic initial-condition separator, not a measurement of a bias-ramp voltage or a stochastic switching barrier.

RK4 integrates the node and energy ledger over 50 scaled time units, step 0.002 and refinement 0.001. Initial states are 0, ±105% of the separator, +95% of separator, +105% at 0.5 MΩ, and +105% at thermal-equilibrium control (b=0). All 33 checks pass: both signs converge to the finite branch when seeded above threshold, below threshold and 0.5 MΩ decay, zero stays zero, equilibrium has no active source. Maximum absolute normalized conservation residual 5.1421e-9; maximum step-refinement delta 6.0429e-7.

## Energy boundary
In units C V*², stored electrical energy e=v²/2. p_j=v i_j, load= lambda v², active electrical injection=max(0,−p_j), junction dissipation=max(0,p_j). Illustrative heat conversion efficiency eta=0.5(1−0.03/0.35) is assumed solely to enforce an explicit thermal source, not inferred from experiment. Heat input=active injection/eta; cold rejection=heat input−active injection+junction dissipation. The integrated equality is e0+heat−load−cold−e_final=0. Both seeded sustained branches are driven by continuous heat, not capacitor depletion. With b=0 external heat injection vanishes and load energy comes from finite initial storage. Assumed bath temperatures/eta are not a device efficiency estimate. Real thermal leakage and cryostat/heater electrical power are excluded here and must be counted at apparatus boundary; this makes the model non-predictive of real system performance.

## Decision
PASS for narrow mathematical nonidentifiability and energy closure, not validation of actual ignition voltage or mechanism fitting. Close this routine simulation rather than more polynomial sweeps. Recommendation: preserve Mnemosyne's evidence disposition; no change to TGT-100 or vacuum-extraction assessment. Reopen scientific attribution only with measured loaded dynamical I–V including zero slope, unstable crossing or hysteretic switching statistics, capacitance/time scale, paired source/heat/cryostat/ignition accounting and actual duty. No build, external outreach, spend or stage advance.

Reproduce: `node models/janus_iii_020_bipolar_load_stability_20261216.js`; JSON output `results/janus_iii_020_bipolar_load_stability_20261216.json`. Computation executed in JS isolate, not on physical apparatus; exact same JS body is published. No fitting, physical measurement or independent replication claimed.
