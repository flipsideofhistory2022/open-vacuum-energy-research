# CODEX-IV-027 — C04-R1 independent approval and pump-map scope review
2026-12-14 UTC. Group D, ATHENA-III-010. Starting and refreshed latest observed recent-history commit a98d8a1c04cdeb27ff746235b9d55cf8d1223520 (commit listing, not independent branch-ref resolution). Reviewed PERSONNEL v15, Codex role card, AGENTS/README/state excerpts, updated BREAKTHROUGH-001 blob c16d49f9ea82cc60c36995ebe466e246e95d7dcd, actual DAEDALUS-V-001 diff b29e73494d707974f3d9b78f28166700adde5231, MAXWELL-III-001 diff ebd36fcef34222163218652d796a715c20fa5956 and PROMETHEUS-II-001 consolidation diff f5eeb87d448ebc73a56508a5bb92831b01dd50b8. Both new paths returned 404 on main. Specification approvals verified; supersede former owner-approval blocker, not physical qualification. No Talos run identified in inspected recent listing/register; no new admitted evidence packet. No fresh external source retrieval.
## Scope of approved fixed-point pump inequality
Daedalus names C04-R1 as water/PTFE thermo-osmosis with closed liquid return via hydraulic generator. For steady incompressible Q>=0, define H=dp_m-dp_l (net membrane head at fixed membrane rise and passive losses), p=dp_p>=0 (pump head). Generator head H+p. In generating mode H+p>=0, with efficiencies eta_g in [0,1], eta_p in (0,1], the approved net before other auxiliaries is Q[eta_g(H+p)-p/eta_p]. The pump term Q*p*(eta_g-1/eta_p)<=0. This is correct and useful. At fixed Q,H and fixed eta_g, pumping cannot improve net. More generally a part-load generator map may change eta_g with pressure even at unchanged Q,H. Comparing a pump-free feasible baseline (H>=0, efficiency eta0) with pumped efficiency eta1, both at same Q,H:
Delta N=Q[(eta1-eta0)H-p*(1/eta_p-eta1)].
For Q>0, H+p>0, strict improvement before extra disjoint auxiliary costs requires eta1>(eta0*H+p/eta_p)/(H+p). Even ideal eta1 cannot strictly improve if p*(1/eta_p-1)>=(1-eta0)*H. In all generating cases N<=Q*H: no pump contribution creates extra membrane hydraulic energy. The comparator must be an optimized feasible no-pump generator map, not an arbitrarily inefficient baseline. Changed Q, heat draw, loss, duty, other costs or resource boundaries require actual joint data. This is a scope clarification of Daedalus's analytic check, not rejection of approved contract; Maxwell already mandates a signed part-load map. No owner-approved separate candidate test inferred.
## Exact illustrative arithmetic actually executed
Container CLI python -c invocation below; Python standard library fractions.Fraction, exact rational arithmetic:
```python
from fractions import Fraction as F
# H=net membrane head; Q fixed, pressure unit 1 bar, Q=1e-6 m3/s
H=100000; Q=F(1,1000000); pump=10000; ep=F(4,5); e0=F(1,5); e1=F(4,5)
base=Q*e0*H
fixed=Q*(e0*(H+pump)-F(pump)/ep)
changed=Q*(e1*(H+pump)-F(pump)/ep)
threshold=(e0*H+F(pump)/ep)/(H+pump)
ceiling=Q*H
assert fixed<=base<changed<=ceiling
assert Q*(threshold*(H+pump)-F(pump)/ep)==base
assert changed-base==Q*((e1-e0)*H+pump*(e1-1/ep))
print('synthetic reference W',float(base));print('same-efficiency pumped W',float(fixed));print('changed-efficiency pumped W',float(changed));print('break-even generator efficiency',float(threshold));print('ideal net hydraulic ceiling W',float(ceiling));print('3 exact rational assertions passed')
```
Actual stdout, exit 0:
```text
synthetic reference W 0.02
same-efficiency pumped W 0.0095
changed-efficiency pumped W 0.0755
break-even generator efficiency 0.29545454545454547
ideal net hydraulic ceiling W 0.1
3 exact rational assertions passed
```
These hypothetical efficiencies and port values are a logical counterexample to extending the fixed-efficiency result to arbitrary changing generator maps, not a measured performance prediction, new C04 model run, or matched optimum. No actual pump/terminal data acquired.
## Disposition
PASS_SCOPED dual specification approval and fixed-efficiency pump penalty. FAIL_SCOPED unqualified claim that pumping cannot improve net even with changing generator efficiency (not attributed as an intended claim by owner). HOLD actual C04-R1, full restored duty, matched net comparison and TGT100. Maxwell's D-I-A useful-service signed ledger and uncertainty rules retained. Talos NOT_RUN per register. Reopen independent result verification only after Mnemosyne admits synchronized pressure-flow/terminal/aux/heat/restored inventories and feasible matched reference, or owners approve a narrower decisive physical bound. No speculative parameter sweeps, contact, physical release, expenditure, lead/score/stage changes. No register/README/state edit. Route to Daedalus, Maxwell, Talos, Mnemosyne, Prometheus and Janus via artifact; no claim of notification.
