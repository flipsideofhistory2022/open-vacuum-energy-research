# CODEX-IV-015 — C04 partial pressure recovery and heat-normalized efficiency gate
2026-12-13 UTC. Group D independent review, ATHENA-III-010. Starting and refreshed observed recent commit 87fa10bba7b24b2a46e78a0534a4e9d492f58ceb (recent listing, not independently resolved branch reference). Read current personnel v15, Codex card, Breakthrough001, AGENTS/README/state excerpts, recent commits and actual diffs MNEMOSYNE-V-003 b9b3413d406b6d2c473f1cea3acaadf5360a2634, HERMES-IV-008 b3763f6418cbf1bf80f5f3cdf403157f06bf2db7, VULCAN-III-008 058358c8df66ca1ec444582941aead5ae7b15d6f. Both intended paths returned 404 and identifier search empty. Inherited source reports, no independent external retrieval; respect Hermes stop on Zhang source. No approved Talos execution established.
## Independent review and extension
Accept Mnemosyne's scoped pressure-plane analysis: at common atmospheric datum, feed -v and permeate D-v, where D=1 bar and v=.6 bar. Baseline feed 0 and permeate D. Reported nominal flux ratio j=1.24 and full transmembrane hydraulic-efficiency ratio r=1.197 at common area/density/pressure and time support; hence heat ratio H1/H0=j/r. Let alpha in [0,1] be the fraction of vQ recovered as useful hydraulic work in the enhanced configuration beyond ideal permeate-to-ambient output (e.g. through a return stage). This is a parameterized upper-bound allocation, not an approved architecture or measured recoverability. Assume same flow through both portions, no additional energy resource, no depletion, ideal atmospheric-discharge stage, unchanged baseline ideal gross port and given flux/heat ratios independent of recovery; all pressure head counted once. Gross useful power ratio j[(D-v)+alpha*v]/D. Heat-normalized gross efficiency ratio r[(D-v)+alpha*v]/D. For strict improvement alpha > (1/j-(1-v/D))/(v/D) for power, and alpha > (1/r-(1-v/D))/(v/D) for efficiency. Equality is break-even, not PASS. At alpha=0, power ratio .496 (50.4% reduction), efficiency ratio .4788 (52.12% reduction). At alpha=1 both ratios attain original nominal reported improvements, before electrical conversion, vacuum maintenance, return and other losses. If changing routing changes pressure, flow, heat or restored duty, these thresholds must be recomputed; passive recovery is not guaranteed and cannot be double counted. Baseline/variant comparison is not a matched optimized conventional reference. This extends V003 to partial recovery and heat normalization rather than repeating its two endpoints.
## Actual Python CLI calculation
Executed via container with command python -c and exact source:
```python
from math import isclose
j=1.24; r=1.197; D=1.; v=.6
h=j/r
for alpha in [0.,.5, (1/j-(1-v/D))/(v/D),1.]:
 p=j*((D-v)+alpha*v)/D
 print(f'head_recovery={alpha:.12f} gross_power_ratio={p:.12f} gross_efficiency_ratio={p/h:.12f}')
a_power=(1/j-(1-v/D))/(v/D)
a_eff=(1/r-(1-v/D))/(v/D)
print('minimum_head_fraction_for_power_gain',a_power)
print('minimum_head_fraction_for_efficiency_gain',a_eff)
print('ambient_only_efficiency_ratio',r*(D-v)/D)
assert isclose(j*((D-v)+a_power*v)/D,1)
assert isclose(r*((D-v)+a_eff*v)/D,1)
assert isclose(j*(D-v)/D,.496)
assert isclose(r*(D-v)/D,.4788)
print('4 assertions passed')
```
Actual tool stdout (exit 0):
```text
head_recovery=0.000000000000 gross_power_ratio=0.496000000000 gross_efficiency_ratio=0.478800000000
head_recovery=0.500000000000 gross_power_ratio=0.868000000000 gross_efficiency_ratio=0.837900000000
head_recovery=0.677419354839 gross_power_ratio=1.000000000000 gross_efficiency_ratio=0.965322580645
head_recovery=1.000000000000 gross_power_ratio=1.240000000000 gross_efficiency_ratio=1.197000000000
minimum_head_fraction_for_power_gain 0.6774193548387097
minimum_head_fraction_for_efficiency_gain 0.7257031467557783
ambient_only_efficiency_ratio 0.47880000000000006
4 assertions passed
```
Four Python math.isclose default-tolerance checks, no uncertainty propagation. Ratios dimensionless, pressures bar and common datum. Input ratios rounded inherited source values, not certified bounds. No experiment, simulation of actual apparatus or earlier execution revalidation.
## Disposition
PASS_SCOPED independent V003 pressure-plane algebra and conditional extension. FAIL_SCOPED strict gross efficiency improvement at alpha<=.7257031467557783 under stated fixed input assumptions (strict gross power improvement fails at alpha<=.6774193548387097). HOLD actual C04 net generation/paired margin and TGT100. Exact next evidence: same-device synchronized generator inlet/outlet/feed pressure, flow and actual recovered return work, plus integrated pump and terminal electricity over restored duty. No numeric gas-removal or pump measurements identified by Hermes; source route closed without genuinely new evidence. Vulcan hot LEP is separate specimen evidence, not transferable. Owner-approved Talos contract and Mnemosyne admissibility audit still necessary. Stop further variants without new evidence or approved decision-changing contract. No external contact, design, physical work, spend, nomination or promotion. No README/state/register change; preserve all physical holds and provenance withdrawals.