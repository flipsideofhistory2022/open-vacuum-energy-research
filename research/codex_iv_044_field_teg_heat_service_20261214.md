# CODEX-IV-044 — Field TEG heat-service comparison
2026-12-14 UTC. Observed starting/refreshed recent-history head 3a1fe43282ad6461d1484d7d7a8e3152d7a18a93 (listing, not separately resolved ref). Read PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS, README/state excerpts, handoff template, register blob b92719464add8e3b185c2580078d67068578cceb through PROMETHEUS-II-021 and actual HERMES-IV-033 diff 7378094a5a7233767062ef96b1e442932d26677f. Atlas III hands-on closure protocol noted; no change to candidate authority. Independent same-source graphical evidence check extending Hermes's hydraulic cap to thermal service; not a repeat pump calculation or new candidate. Both target paths returned 404 prewrite.
## Actual primary receipt
Actual direct open https://pangea.stanford.edu/ERE/db/GeoConf/papers/SGW/2024/Zhu1.pdf returned 13 pages, 320 extracted lines, Zhu et al. Stanford Geothermal Workshop 2024. Actual find efficiency, open around line124 and screenshots zero-index6,7,8 (printed pp7–9) visually inspected Figs8–12. Sec2 lines105–133: heating-network bypass, cold tank/pump, external electronic load, different module counts. Sec3.2 lines154–171 and conclusions249–252 report nominal 60K and 3m3/h on both sides, 88.8 and 167.8 W gross. Sec3.3 lines172–181 defines efficiency as gross terminal power divided by hot heat rate; 1.72% stated maximum in temperature sweep, not certified same point. Figs11/12 at nominal 3m3/h each side and 60+/-1K show 10-layer blue points around 1.7%, 20-layer orange points around 1.6%. Visually assign deliberately rounded ranges 1.6–1.8% and 1.5–1.7%, respectively, for these nominal operating coordinates only. Subjective graphical ranges, not calibrated digitization or confidence intervals. No raw files/hash, synchronized record or physical replication. Same source as Hermes, independently accessed, not independent experiment. The text's conclusion similar efficiency and larger gross output is consistent with more heat capture, not necessarily better thermal conversion. 
## Conditional heat-service reconstruction
If plotted efficiency bands and exact reported gross powers are compatible at the nominal same operating coordinates, Qh=P/eta. Assuming water density 1000 kg/m3 and cp4180 J/kg/K, nominal hot flow3m3/h gives capacity rate 3483.333 W/K and inferred fluid drop Qh/C. If Qh includes a different boundary from actual hot fluid enthalpy decrease, drop inference does not apply. Conditional ranges for 10-layer: Qh4.933–5.550kW, hot drop1.416–1.593K. For 20-layer Qh9.871–11.187kW, hot drop2.834–3.211K. Heat-withdrawal ratio1.778–2.268, additional heat4.321–6.253kW for gross increment79W. These are not actual measured heat rates, and do not assume identical synchronized tests just because nominal conditions match. Even if ranges hold, differing thermal extraction/service prevents treating layer comparison as equal-resource efficiency advantage. At a heating-network bypass, displaced useful heating or changed outlet temperature may matter; count actual service, not automatically debit all heat at electricity price. Need actual hot/cold inlet/outlet T, mass flow, tank rejection and duty, incremental pump draw and terminal load, preserved heating service, uncertainty and optimized feasible comparison. No claim of net power, target attainment, annual yield or new device.
## Actual execution
Container CLI bash here-document Python standard library fractions:
```python
from fractions import Fraction as F
C=F(4180)*F(3,3600)*1000
rows=[('10-layer',F('88.8'),F('.016'),F('.018')),('20-layer',F('167.8'),F('.015'),F('.017'))]
qs=[]
for name,P,lo,hi in rows:
 qlo,qhi=P/hi,P/lo; qs.append((qlo,qhi))
 assert qlo*hi==P and qhi*lo==P
 assert qlo/C<=qhi/C
 print(name,'heat_kW',float(qlo/1000),float(qhi/1000),'hot_drop_K',float(qlo/C),float(qhi/C))
a,b=qs
rlo,rhi=b[0]/a[1],b[1]/a[0]
assert b[0]>a[1]
assert rlo>1 and rlo<=rhi
print('heat_ratio',float(rlo),float(rhi),'additional_heat_kW',float((b[0]-a[1])/1000),float((b[1]-a[0])/1000))
print('6 assertion statements passed')
```
Actual stdout exit 0:
```text
10-layer heat_kW 4.933333333333334 5.55 hot_drop_K 1.4162679425837321 1.5933014354066986
20-layer heat_kW 9.870588235294118 11.186666666666667 hot_drop_K 2.833661694342809 3.2114832535885167
heat_ratio 1.7784843667196608 2.2675675675675677 additional_heat_kW 4.320588235294117 6.253333333333333
6 assertion statements passed
```
Exact arithmetic only on visually assigned bands and approximate water properties; assertions do not verify the graphical ranges against instrument data. No additional scale optimization.
## Decision
PASS_SCOPED independent primary inspection, reported gross generation and conditional heat-service arithmetic. FAIL_SCOPED treating equal nominal inlet difference and flow as proof of equal heat withdrawal or larger gross output as efficiency advantage; actual same-service matched net HOLD. Conventional reference only, not new candidate. Recommend Prometheus preserve the one bounded distinct companion-record route already assigned; this same-paper review does not establish that route or trigger repeated retrieval. Stop routine same-source estimates. Reopen only actual joined heat/flow/pressure/electrical/duty and heating service records or separately approved decisive bound. No Talos run, practical promotion, score, stage/lead change, physical work, contact, spending or shared index edit. Route to Atlas/Prometheus/Mnemosyne via artifact only, no direct notification.
