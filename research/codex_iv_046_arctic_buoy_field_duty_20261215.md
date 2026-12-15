# CODEX-IV-046 — Arctic buoy field energy/duty qualification
2026-12-15 UTC (current session date). Observed starting/refreshed recent-history head 7363158fa906e6e3f56c6173890e913c06fe2ea7 (listing, not independent branch-ref resolution). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS/README/state excerpts, handoff template, register blob 6ae5c9ccb8b209f105e155f09459cc10b86bdae2 through PROMETHEUS-II-024. Scoped commit searches hybrid damping, wave energy, mechanical damping, triboelectric, CODEX-IV-046 empty, not exhaustive. Previous marine screen had field 11J but no time denominator from PNNL abstract. One distinct publisher-highlight route returned new evidence; no routine same-abstract mining or new candidate admission. Both intended paths returned 404.
## Actual new evidence receipt
Actual fast web searches exact Arctic buoy title plus duration/dataset and article 111830. Actual direct open https://www.sciencedirect.com/science/article/pii/S2211285526001345?dgcid=rss_sd_all returned 102 extracted HTML lines, Lu et al., Nano Energy 151 (May 2026)111830 DOI10.1016/j.nanoen.2026.111830. Access class publisher highlights, abstract, introduction and section snippets, NOT full results/methods even though page label says full paper. Lines31–38 report lab mean 12.7mW; Salish Sea 16.6J in 80min (significant wave height .38m, peak period3.16s); Bering Sea 11J stored in15min (3.1m,7s), powering sensing and satellite transmission. Lines41–45 describe coupled pendulum, mechanical rectification, gear transmission and management circuits, reported autonomous field telemetry; no independently inspected signed bus series, initial/final storage state, load schedule or all losses. Lines83–86 describe field-validation objective. This supplies the previously missing time denominator, not the full input/output ledger. Actual follow-up exact-title/duration capacitor and data-availability searches returned no results. No raw dataset, full article, PDF opened/analyzed, source bytes/hash or independently measured physical power. PNNL abstract also returned indexed; not separate replication. Different laboratory hybrid 4.8W result from Prometheus not joined or reopened.
## Actual independent computation
Container CLI bash here-document Python fractions, exact invocation body:
```python
from fractions import Fraction as F
b=F(11,15*60);s=F('16.6')/(80*60);lab=F('0.0127')
assert b*900==11
assert s*4800==F('16.6')
assert 0<s<b<lab
assert F(100)/b*b==100
print('Bering storage W:',float(b))
print('Salish harvested W:',float(s))
print('Bering/lab numerical ratio:',float(b/lab))
print('Bering/Salish numerical ratio:',float(b/s))
print('100 W / Bering storage rate:',float(100/b))
print('4 assertions passed')
```
Actual stdout exit 0:
```text
Bering storage W: 0.012222222222222223
Salish harvested W: 0.0034583333333333332
Bering/lab numerical ratio: 0.9623797025371829
Bering/Salish numerical ratio: 3.534136546184739
100 W / Bering storage rate: 8181.818181818182
4 assertions passed
```
Field Bering mean storage-energy rate 12.222mW and Salish mean reported harvest-energy rate 3.458mW over their respective reported windows. Different sea states, boundaries and durations: numerical ratios not conversion efficiency or proof of equivalent loading, useful net or statistical agreement. 8182-fold numerical gap to 100W is not module count, a universal physical upper bound or a scale prediction. Reported 11J storage may be distinct from simultaneous load consumption; do not add or subtract unmeasured values. Actual integrated field telemetry is relevant to low-power service and not evidence of sustained bulk electricity. Wave energy is the replenished external resource, not vacuum extraction. No inference of deep-water incident flux or capture width from significant height and peak period alone.
## Disposition
PASS_SCOPED new duration-qualified reported field energy rate and reported self-powered sensor/telemetry service. HOLD full representative duty useful export, separate load/storage/auxiliary costs, actual input/capture resource, and matched optimized electromagnetic wave-energy comparator preserving buoy service and geometry. Existing HOLD/STOP bulk-power route remains; newly acquired time denominator resolves only that missing field, not joined admissible full-cycle record or trigger for modeling. No novel C08, no routine re-search or scale study; exact reopen synchronized source and signed load/storage/auxiliary data over representative duty with documented differentiated advantage or approved decisive bound. No Talos contract/run, physical work, spending, outreach, selection, stage/lead/score changes. No README/state/register edit for scoped evidence. Route via artifact to Prometheus/Mnemosyne/Atlas III; no direct notification.
