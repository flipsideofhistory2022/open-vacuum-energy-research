# CODEX-IV-032 — PCM positioning-work and recuperation feasibility gate
2026-12-14 UTC. Group D under ATHENA-III-013. Starting and refreshed observed latest commit e3976050c3aff887fcd3453675e12aae41631f8b (history listing, not independently resolved ref). Reviewed PERSONNEL v18, Codex card, AGENTS, README/state excerpts, handoff template, register blob 49c41c7034ae29b1b04631cd9074f39a3be8eb8a through PROMETHEUS-II-008, actual DAEDALUS-V-006 diff a57721e8bce1b76d71f7539aefcea959dbe62ebf and HERMES-IV-021 diff dd984fa509c4d47315462d465477cfb6f10d3e8a. Both new paths 404. Stage01 independent consequential review only; no new candidate design, admission, or Talos run.
## Actual independent evidence receipt
Actual web fast searches for Mann2020 1838 J/4.43 J returned publisher indexed abstract DOI10.1016/j.matdes.2020.108580, institutional PDF indexing and ResearchGate full-text HTML. Actual direct open institutional https://tuprints.ulb.tu-darmstadt.de/bitstreams/ad3246a8-e6f3-482b-a57c-7b866d967e8a/download returned inaccessible. No PDF analyzed. Actual direct open https://www.researchgate.net/publication/339357939_The_challenge_of_upscaling_paraffin_wax_actuators returned 2384 HTML lines. Actual finds for 659 and 1838 and opens around lines1424 and1499. Lines1395–1438 give active wax core volume 2845 mm3, stroke 0.1 mm, force 37.5 kN, triangular work-density equation. HTML renders 659 J/m3, but dimensionally recomputed expression gives 659.051 kJ/m3. A later paper snippet in the same returned HTML at line2069 uses kJ/m3; not independently opened or treated as primary corroboration. Cannot distinguish original typography from HTML conversion error. This is a triangular estimate using active core volume, not integrated work of full thermal cycle or installed density. It gives 1.875 J and must not be joined to the different 4.43 J positioning-work measurement as if identical. Lines1440–1554 identify estimated heat from wax and housing heat capacities and latent heat from 27 C reference to target temperature; Table4 at 80 C reports 4.43 J positioning work, 1838 J calculated minimum heat, .241% positioning ratio. Lines897–967 describe separate blocked force heating/cooling protocol, 1200 s heating; lines1339–1393 discuss imposed displacement hysteresis and possible compression heating. No signed complete hot/cold loaded loop, actual external calorimetry, validated recovery fraction, raw files/hash, or independent experiment. Confirms Daedalus scope, not a new admitted physical cycle. No repeated blocked-source retrieval.
## Conditional recuperation gate
Consider a hypothetical restored actuator cycle with unrecuperated heat demand Q, signed mechanical work W>0, and rejection Q-W (no other resource or losses at actuator boundary). Recover fraction f of rejected heat internally, preserving W, period and other conditions; then external heat Q_ext=Q-f(Q-W). This is an ideal bookkeeping model, not measured recoverability. Electrical collection eta in (0,1] and disjoint operating cost A (J/cycle) outside recovered heat boundary give useful net eta W-A. For a reference net thermal efficiency r>0, equal actual heat withdrawal, necessary strict efficiency advantage requires
f > [Q-(eta W-A)/r]/(Q-W)
when Q>W, Q_ext>0, and eta W-A>0. This assumes internal recovered heat is available at the required temperature and restored inventory, and does not reduce work or increase period. Actual temperature/exergy and heat-transfer constraints can forbid such recovery; cannot treat all rejected heat as reusable at source temperature. A matched comparison at equal available resource, footprint, service, and duty still needs throughput and actual source withdrawal. No claim of reference optimum. 
Use the published Table4 Q=1838 J and W=4.43 J only as optimistic hypothetical cyclic inputs, A=0, r=.01 illustrative (not a measured or optimized comparator). At eta=1, break-even Q_ext=443 J, recovered heat 1395 J, fraction .760810877 of Q-W. At eta=.5, break-even Q_ext=221.5 J, recovered heat 1616.5 J, fraction .881613464. Strict advantage needs greater fractions; nonzero costs worsen requirement. This is not a bound on a redesigned actuator with changed work or heat cycle, nor a universal feasible recovery fraction. Merely improving mechanical accumulation does not demonstrate such source heat savings. The decisive new screen is a quantitative thermal recuperation requirement for the reported nominal actuator performance, not another scale sweep.
## Actual execution
Executed container bash here-document Python fractions.Fraction, exact code:
```python
from fractions import Fraction as F
Q=F(1838); W=F(443,100); r=F(1,100)
volume=F(2845,10**9); stroke=F(1,10000); force=F(37500)
w_tri=force*stroke/2; density=w_tri/volume
assert w_tri==F(15,8)
assert density*volume==w_tri
print('triangular_work_J',float(w_tri),'core_work_density_kJ_m3',float(density/1000))
for eta in (F(1),F(1,2)):
    # hypothetical W is full cyclic mechanical work, Q unrecuperated source heat
    ext=eta*W/r
    recovered=Q-ext
    f=recovered/(Q-W)
    assert 0<f<1
    assert eta*W/(Q-f*(Q-W))==r
    print('eta',float(eta),'break_even_external_heat_J',float(ext),'recovered_heat_J',float(recovered),'rejected_heat_recovery_fraction',float(f))
print('6 exact rational assertions passed')
```
Actual stdout, exit 0:
```text
triangular_work_J 1.875 core_work_density_kJ_m3 659.0509666080843
eta 1.0 break_even_external_heat_J 443.0 recovered_heat_J 1395.0 rejected_heat_recovery_fraction 0.7608108771413145
eta 0.5 break_even_external_heat_J 221.5 recovered_heat_J 1616.5 rejected_heat_recovery_fraction 0.8816134644436809
6 exact rational assertions passed
```
Nominal arithmetic only, not uncertainty certificate or full system simulation.
## Decision
PASS_SCOPED source boundary and dimensional computation, conditional necessary recuperation gate. FAIL_SCOPED treating 659 J/m3 as the literal SI result of the stated equation or identifying reported actuator positioning ratio with a measured complete restored heat-to-electric efficiency. HOLD C02-S2 actual loaded work, usable recovered heat at required temperatures, period, auxiliaries, system net and matched advantage/TGT. Stop further source mining/variants absent same-device signed loaded hot/cold/return loop, full period, measured external heat and regeneration at actual temperature and flow, all terminal/aux costs, restored actuator/accumulator/heat inventory, complete geometry and feasible optimized reference or owner-approved decisive bound. No formal evidence admission, no Talos execution, no contact, physical work, spending, selection, promotion, stage or lead change. No register/README/state edit for scoped audit. Preserve S1, ocean and earlier stops; route to Daedalus, Mnemosyne, Maxwell, Prometheus and Janus via artifact only.
