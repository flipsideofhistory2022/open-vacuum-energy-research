# CODEX-IV-045 — Passive TEG gross-output instrument margin
2026-12-14 UTC. Starting/refreshed observed recent-history head 5e4bcf670272cd81885f232fe7a289f8b9e402e4 (listing, not separately resolved ref). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS, README/state excerpts, handoff template, register blob bc415677355e18c2b9524ef4edfe960a9e4f4d9b through PROMETHEUS-II-023. Prior industrial TEG companion route closed; no new approved practical test. Independent measurement-margin check of a different newly reported passive-cooling conventional reference, not a repeated scale or pump estimate. Both new paths 404. 
## Actual fresh primary receipt
Actual web open https://www.mdpi.com/1996-1073/14/18/5815, Araiz et al., Energies 14(18)5815, 14 Sep 2021, 692 HTML lines. Actual find 10.6 and pressure losses, opens around lines332 and584. Sec3.3 lines333–340 says both prototypes have identical hot heat exchanger design, six thermoelectric modules each, passive natural convection thermosyphon versus fan-cooled finned sink. Table1 lines580–587 lists voltmeter accuracy +/-0.2V and ammeter +/-0.02A, resolutions .1V/.01A. Table2 lines590–602: 405C inlet, 70kg/h gas, 4V fan, passive gross 9.60W at reported 19.9ohm and fan device gross5.73W at19.8ohm with .48W fan; separate 130kg/h 10.6W and 9.1W gross (Table4) not joined to Table2 resistance. Sec3 lines295–305 identifies existing blower, simulated hot-side pressure losses at 560C, not measured incremental electrical draw at 405C. No PDF opened/analyzed, raw data, bytes/hash, direct metered time series or actual confidence intervals acquired. Same paper as Prometheus, independent access not physical replication. No further retrieval.
## Conditional meter-only margin
At the two Table2 nominal near-optimum reported resistive load points, assume P=VI and R=V/I at the same representative steady electrical measurement; then V=sqrt(PR), I=sqrt(P/R). If published meter accuracies can be treated as hard simultaneous absolute error bounds and the reconstructed values are sufficiently accurate proxies for the displayed readings, positive V,I imply product interval [(V-.2)(I-.02),(V+.2)(I+.02)]. This conservative product envelope does not require independent errors. Independent worst combinations across devices yield a gross-output difference lower estimate P_passive_lo-P_fan_hi. This is NOT a certified uncertainty interval: reported P,R rounded, temporal averaging and covariance may differ, instrument resolution not separately propagated, no drift/thermal matching/load/installation uncertainties or calibration certificate. No auxiliary fan uncertainty needed for gross comparison. Full net margin equals actual gross difference plus avoided actual fan draw minus any additional disjoint supply/control/heat-service losses, which are unqualified. Neither identical hot-side design nor equal nominal gas flow proves equal resource withdrawal, blower consumption, footprint or representative service. No inference of TGT compliance or universal passive superiority.
## Actual executed verification
Container CLI bash here-document Python:
```python
from math import sqrt
p=[9.60,5.73]; r=[19.9,19.8]; dv=.2; di=.02
bounds=[]
for P,R in zip(p,r):
 v=sqrt(P*R); i=sqrt(P/R)
 lo=(v-dv)*(i-di); hi=(v+dv)*(i+di)
 assert abs(v*i-P)<1e-12
 assert lo<P<hi
 bounds.append((lo,hi))
 print(f'P={P:.2f} V={v:.9f} I={i:.9f} conditional_interval=[{lo:.9f},{hi:.9f}]')
lo=bounds[0][0]-bounds[1][1]; hi=bounds[0][1]-bounds[1][0]
assert lo>0
assert lo<p[0]-p[1]<hi
print(f'gross_margin=[{lo:.9f},{hi:.9f}] nominal={p[0]-p[1]:.9f}')
print('6 assertions passed')
```
Actual stdout exit 0:
```text
P=9.60 V=13.821722035 I=0.694558896 conditional_interval=[9.188653780,10.019346220]
P=5.73 V=10.651478771 I=0.537953473 conditional_interval=[5.413379730,6.054620270]
gross_margin=[3.134033510,4.605966490] nominal=3.870000000
6 assertions passed
```
Independent arithmetic only, not direct measurement. Conditional margin survives the specified meter-only error envelopes without counting .48W fan saving, at the distinct 70kg/h 4V point. No extrapolation to 130kg/h, site power, annual duty or 100W. 
## Decision
PASS_SCOPED independent primary receipt and meter-only robustness of reported gross advantage at Table2 nominal conditions. HOLD complete uncertainty, actual source/service-matched net comparison, installation and TGT. This is evidence for conventional passive heat rejection as a useful comparator, not a new candidate or generator invention. Respect PROMETHEUS-II-023 stop: no more routine estimates/source mining absent genuinely joined resource/service data or a distinct approved question. Prior industrial TEG, S4/C07 and other stops retained. No Talos run, physical work, contact, spending, stage/lead/score changes or shared index edits. Route to Prometheus, Mnemosyne, Atlas III via artifact only, no direct notification.
