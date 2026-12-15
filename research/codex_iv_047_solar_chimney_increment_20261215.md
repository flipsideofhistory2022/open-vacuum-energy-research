# CODEX-IV-047 — Hybrid solar chimney incremental output and measurement resolution
2026-12-15 UTC. Observed start/refreshed recent-history head fbe34ae9c36300b9f05a0f8dac72f563655315d4 (listing, not separately resolved ref). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS/README/state excerpts, handoff template and BREAKTHROUGH-001 blob 7b097589b524d90f7441c612aeccbf0dadf81918 through PROMETHEUS-II-025. Scoped commit searches solar chimney and CODEX-IV-047 returned the owner screen only or empty; not exhaustive. Both new paths explicitly 404. Independent quantitative decomposition of reported output and meter-only resolution check, not a candidate reopening or additional design.
## Actual source receipt
Actual web open https://www.iieta.org/journals/ijht/paper/10.18280/ijht.440432 returned 668 HTML lines, Abd Ali et al., International Journal of Heat and Technology 44(4),1685–1696, online 31 Aug 2026, DOI10.18280/ijht.440432. Actual find 24.4 and opens around lines220,285,491. Sec2 Eqs8–14: estimated turbine power using stipulated efficiency .85; PV power VI; external water heat term. Table1 lines250–256 nominal 2 L/min water supply, hybrid 58–65C, representative 600 W/m2, not joined instantaneous heat input. Table2 2m chimney, .1m diameter, .69m2 collector; Table3 two nominal 50W panels. Table4 lines293–298 stated DC voltage +/-0.5%, current +/-0.8%. Lines443–448 explicitly no instrumented physical turbine-generator in present prototype. Tables6/8 lines497–528 provide eight hourly PV and estimated kinetic component values; 13:00 reported 24.32W PV, .04487W kinetic and 24.36487W total, uncertainty PV +/-1.3%, kinetic +/-8.2%, total +/-3%. At 16:00 displayed component sum 7.273W differs from reported total7.276W by .003W; likely rounding or transcription, not established cause. No raw data, PDF analyzed, physical replication, source bytes/hash or synchronized battery/terminal/thermal ledger. Same paper as Prometheus, independent access not independent experiment.
## Result
At peak, estimated turbine fraction .1841586% of component sum; PV supplies 99.8158414%. Across all eight tabulated points the estimated kinetic fraction is below .623%. Under the conditional interpretation of stated PV instrument errors as simultaneous hard relative bounds on nominal displayed V and I, product lower/upper values are P*(1-.005)*(1-.008) and P*(1+.005)*(1+.008). These are conservative conditional meter-only bounds, not certified statistical intervals or uncertainty on a paired measured difference. At 13:00 PV interval24.0048128–24.6371328W; downward deviation .3151872W exceeds the estimated turbine contribution by factor7.02445, even its stated +8.2% proxy excursion remains below this deviation. Thus the combined gross estimate is not evidence resolving incremental turbine contribution against a PV-only reference. Correlated or differential measurements might resolve a small increment; uncertainty in absolute PV measurement does not prove impossibility or invalidate separately estimated airflow. Actual PV cooling could increase or decrease PV output relative to standalone PV, not quantified here. At fixed reported nominal flow and hypothetical .5 pump efficiency, if entire .04487W proxy were recoverable as incremental electricity, additional hydraulic head from the chimney water circuit alone must be below673.05Pa for positive incremental net with zero other costs and unchanged PV; this is not measured pressure drop or a bound on different architecture. Already existing hot-water resource/service must be included; no automatic charge of baseline pump cost. No inference of complete net, matched PV superiority or TGT100 from reported peak.
## Actual execution
Container CLI bash here-document Python standard library fractions, exact executed body:
```python
from fractions import Fraction as F
rows=[('9','6.1','.0382','6.1382'),('10','12.3','.039','12.339'),('11','15.15','.043','15.193'),('12','19.51','.0442','19.5542'),('13','24.32','.04487','24.36487'),('14','23.9','.04487','23.94487'),('15','20.93','.0442','20.9742'),('16','7.23','.043','7.276')]
for h,p,k,t in rows:
 p,k,t=map(F,(p,k,t));print(h,'kinetic_fraction_pct',float(100*k/(p+k)),'total_minus_sum_W',float(t-p-k))
p,k=F('24.32'),F('.04487'); dv,di=F('.005'),F('.008'); u=F('.082');lo=p*(1-dv)*(1-di);hi=p*(1+dv)*(1+di);q=F(2,60000);eta=F(1,2)
assert p+k==F('24.36487')
assert k/(p+k)<F(1,500)
assert hi-p>k and p-lo>k
assert k*(1+u)<p-lo
assert k*eta/q*q/eta==k
assert F('7.276')-F('7.23')-F('.043')==F('.003')
print('peak fraction pct',float(100*k/(p+k)))
print('PV meter-only interval W',float(lo),float(hi))
print('peak turbine proxy W',float(k),'meter-only lower deviation W',float(p-lo),'ratio',float((p-lo)/k))
print('conditional head Pa',float(k*eta/q))
print('6 assertions passed')
```
Actual stdout, exit 0:
```text
9 kinetic_fraction_pct 0.622332279821446 total_minus_sum_W 0.0
10 kinetic_fraction_pct 0.3160709944079747 total_minus_sum_W 0.0
11 kinetic_fraction_pct 0.2830250773382479 total_minus_sum_W 0.0
12 kinetic_fraction_pct 0.22603839584334823 total_minus_sum_W 0.0
13 kinetic_fraction_pct 0.1841585857014628 total_minus_sum_W 0.0
14 kinetic_fraction_pct 0.1873887809789738 total_minus_sum_W 0.0
15 kinetic_fraction_pct 0.21073509359117393 total_minus_sum_W 0.0
16 kinetic_fraction_pct 0.5912278289564141 total_minus_sum_W 0.003
peak fraction pct 0.1841585857014628
PV meter-only interval W 24.0048128 24.6371328
peak turbine proxy W 0.04487 meter-only lower deviation W 0.3151872 ratio 7.024452863828839
conditional head Pa 673.05
6 assertions passed
```
Exact arithmetic on nominal tabulated values, no physical simulation or calibrated uncertainty propagation beyond stated assumptions.
## Decision
PASS_SCOPED quantitative decomposition and conditional resolution analysis; FAIL_SCOPED interpreting 24.365W as measured chimney electricity or proof of non-PV incremental advantage. HOLD actual net, matched PV-only plus same heat/ventilation service comparison, representative duty and TGT. Preserve PROMETHEUS-II-025 HOLD/STOP; recommend no further routine estimates or source mining. Reopen only actual signed turbine-generator and PV/load/storage measurements, same-aperture matched PV reference with thermal/ventilation service and hot-water source/cost ledger, representative duty and differential uncertainty sufficient to resolve claimed increment, or approved decisive bound. No new C08, Talos run, contact, spending, physical work, selection, stage/lead/score changes. No README/state/register edits for scoped result. Route via artifact to Prometheus/Mnemosyne/Atlas; no direct notification claimed.
