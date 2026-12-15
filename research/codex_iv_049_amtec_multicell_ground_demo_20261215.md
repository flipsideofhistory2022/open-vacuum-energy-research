# CODEX-IV-049 — Passive-return AMTEC multi-cell ground demonstration
2026-12-15 UTC. Observed starting and refreshed recent-history head c8acd714671e5f45f5f0821993ff7670b21993db (listing, not separately resolved branch ref). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS, README/state excerpts, handoff template, BREAKTHROUGH-001 blob f2d90814568175c8a972093e117ea82992404ee6 through PROMETHEUS-II-027. IV048 standalone pumped cell and owner passive-return evidence are distinct from the following multi-cell demonstration. No hybrid modeling, candidate reopening, or practical admission. Scoped searches PX-3G, Pluto, CODEX-IV-049 returned empty, not exhaustive. Both target paths explicitly returned 404 before write.
## Actual evidence receipt
Actual fast web searches Tanaka/Fujii passive wick cell and AMTEC multi-cell ground demo/lifetime. Actual J-STAGE publisher HTML https://www.jstage.jst.go.jp/article/kakoronbunshu1975/25/1/25_1_112/_article/-char/en returned 115 lines, abstract lines64–66 corroborates owner 923K, .13W/cm2 initial, >.1W/cm2 over100h. Direct PDF open inaccessible, no additional area or measured absolute power obtained from that paper. Not combined with later PX cells.
Actual search and open of author-uploaded Tournier and El-Genk conference article IECEC-98-057, August1998, https://www.researchgate.net/publication/271703901_An_analysis_of_AMTEC_multi-cell_ground_demo_for_the_PlutoExpress_mission returned 173 HTML lines, abstract lines23–26. Actual click4 returned scanned PDF (8 pages, zero extracted lines); actual screenshots zero-index0,1,2,5, printed pp69,70,71,74 were visually inspected. P69 reports measured peak27W, nominal16V, 1123/553K, 8 cells; p70 illustrates passive liquid-return wick; p71 confirms series electrical connection, electrically heated vacuum test with cooled shroud, temperatures monitored at only one central cell, reported electrical power uncertainty approximately2%, spread at system peak 2.94–3.76W and 1.73–2.21V. P74 reports system peak27W at1.7A,15.9V and9.3ohm nominal external load, fitted internal leakage not independently measured, separately quoted best-cell efficiency13.1% not system heat/efficiency. Table1 on p71 lists individual-cell operating times (PX-3G1590h), not overall system duty.
Actual separate direct open of author manuscript https://www.academia.edu/11643026/Analysis_of_test_results_of_a_ground_demonstration_of_a_Pluto_Express_power_generator returned 79 HTML lines. Lines17,21–24 explicitly confirm capillary return, series connection, electrical heater, tests at multiple conditions, approximately3000h continuous system operation before shutdown, and power measurement uncertainty around2%. Lines47–54 corroborate peak and distinguish calculated internal temperatures/leakage from observed terminal values. Same campaign, not independent physical replication. The continuous duration does not establish 27W sustained across3000h. No original time series, raw instrument files, actual heater wall draw, rejection costs, PDF bytes/hash or separately measured full restoration ledger obtained. Separate indexed literature reports long-term PX-3A power degradation, not joined to PX-3G. No further source recovery attempts.
## Independent verification
At reported nominal 27W point, 15.9V*1.7A=27.03W, I²R=26.877W and V²/R=27.183871W, mutually compatible with stated approximate2% power measurement uncertainty and rounding. Conditional treat +/-2% of each reported power as hard symmetric bound (not a calibrated joint confidence interval); overall [26.46,27.54]W, strongest cell minimum3.6848W, weakest maximum2.9988W, residual spread at least .686W. Eight times strongest nominal cell output30.08W exceeds actual reported sum27W by3.08W, and the stipulated hard-bound intervals leave at least1.9384W difference. This is a check on naive best-cell multiplication at the observed system operating point, NOT proof of performance of a new identical-cell assembly, optimized independent loads or a general scaling limit. Actual mean output, auxiliary draw and duty unqualified.
If the entire restored generator receives heat solely at 1123K and rejects it solely at553K, without another input resource, reversible Carnot efficiency 0.5075690 implies minimum heat input53.19473684W for27W output (52.13084211W at conditional lower power). These are ideal necessary heat floors under stipulated whole-device reservoir temperatures, not measured or reconstructed actual heat consumption; temperatures reported at only one cell and other thermal ports may change the bound. The test is electrically heated, so gross electrical output does not establish self-sufficiency. Passive fluid return eliminates a particular circulation mechanism, not all cooling/control, thermal losses or source costs. No joining to IV048 pumped FT6 or modeled AMTEC-TEG.
## Actual computation
Actual container CLI bash here-document Python, executed source:
```python
from fractions import Fraction as F
P,V,I,R,best,weak,e,H,C=map(F,['27','15.9','1.7','9.3','3.76','2.94','.02','1123','553'])
lo,hi=P*(1-e),P*(1+e)
assert lo<=V*I<=hi
assert lo<=I*I*R<=hi
assert lo<=V*V/R<=hi
assert best*(1-e)>weak*(1+e)
assert 8*best*(1-e)>hi
eta=1-C/H
assert 0<eta<1
print('VI_W',float(V*I),'I2R_W',float(I*I*R),'V2R_W',float(V*V/R))
print('peak_interval_W',float(lo),float(hi))
print('cell_spread_W',float(best-weak),'conservative_spread_W',float(best*(1-e)-weak*(1+e)))
print('eight_best_nominal_W',float(8*best),'nominal_gap_W',float(8*best-P),'conditional_min_gap_W',float(8*best*(1-e)-hi))
print('conditional_Carnot',float(eta),'min_heat_nominal_W',float(P/eta),'min_heat_at_lower_W',float(lo/eta))
print('6 assertions passed')
```
Actual stdout exit0:
```text
VI_W 27.03 I2R_W 26.877 V2R_W 27.183870967741935
peak_interval_W 26.46 27.54
cell_spread_W 0.82 conservative_spread_W 0.686
eight_best_nominal_W 30.08 nominal_gap_W 3.08 conditional_min_gap_W 1.9384
conditional_Carnot 0.5075690115761353 min_heat_nominal_W 53.194736842105264 min_heat_at_lower_W 52.130842105263156
6 assertions passed
```
Exact rational arithmetic on reported rounded values; no physical simulation, measured new data, or certified uncertainty.
## Decision
PASS_SCOPED new multi-cell measured terminal peak and passive-return architecture, same-campaign reported continuous test duration and conditional metrological checks. FAIL_SCOPED interpreting peak as full-duration average or best-cell multiplication as demonstrated system output. HOLD actual whole-system net, joined thermal input/rejection, all auxiliary power, representative duty and optimized matched service. Conventional high-temperature reference only. Preserve PROMETHEUS-II-027 HOLD/STOP: no further routine AMTEC searches, arithmetic or hybrid modeling absent genuinely distinct owner coupling with joined resource/terminal/all-cost/lifetime/return ledger and feasible matched comparison or approved decisive bound. No new C08, Talos run, selection, stage/lead/score change, physical work, contact, spending or shared index edits. Route to Prometheus/Mnemosyne/Atlas III via artifact only.
