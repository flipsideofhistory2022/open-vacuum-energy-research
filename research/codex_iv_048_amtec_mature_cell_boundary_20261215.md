# CODEX-IV-048 — AMTEC recirculating cell energy boundary
2026-12-15 UTC. Observed starting/refreshed recent-history head 5ae3b56765194a8594970c93fac028f3ce98f9e8 (listing, not independent branch ref resolution). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS/README/state excerpts, handoff template and BREAKTHROUGH-001 blob f46393dbf0a93dd2943cf185cb19f2aec5c0ea7c through PROMETHEUS-II-026. Owner's AMTEC-TEG hybrid projection remains stopped; distinct question is actual standalone conventional recirculating-cell experimental boundary, not hybrid modeling or candidate admission. Scoped commit searches AMTEC, alkali metal, CODEX-IV-048 empty (even though register contains AMTEC, so not exhaustive content search). Both new paths explicitly 404.
## Actual source receipts
Actual fast web searches AMTEC experimental power and heat/efficiency returned institutional and primary indexed records, including potassium/sodium comparison DOI-page https://www.sciencedirect.com/science/article/pii/S019689040100142X (indexed only, not combined with RTC). Actual open and find on https://www.osti.gov/servlets/purl/10159937#page=1 returned 337 PDF-derived lines, Underwood et al. JPL 1992 CONF-920801-9, DOI10.4271/929142 (indexed SAE record). Actual open around line160 returns Tables1/2 and Eq1. Actual screenshots zero-index4 and5 both failed URL inaccessible; no visual table verification, raw PDF bytes/hash, or original measurement series. Parsed FT6 Table1: electrode area109.9cm2, temperature1059K, open circuit .887V. Table2 mature standard FT6: open-circuit parasitic heat loss density .942 W/cm2, efficiency9.5%, current density .326 A/cm2. Separate 9.7% mature at1091K and 10.2% early at1056K are not joined. Lines42–50 report electrically heated cell, recycling pump, sensed voltage bypasses positive lead resistance; does not establish external delivered bus power or separately metered auxiliary draw. Lines113–114: FT6 lasted33h, FT4 lasted851h, tube failures across experiments. The duration is not a qualified steady maximum-efficiency interval. Lines39 and310: separate prior 550W system cited by authors, not independent receipt or same efficiency point. Eq1 and constants lines200–212 support conditional thermal balance. Projected improved efficiencies in Table3 are not measurements. No fresh evidence for actual AMTEC-TEG hybrid, no physical replication.
## Independent conditional reconstruction
Let A=109.9cm2, j=.326A/cm2, eta=.095, qloss=.942W/cm2, F=96485C/mol, Lv=89070J/mol and cp=28.86J/(mol K), all nominal parsed report values. I=A*j. The paper's Eq1 implies Q_in = A*qloss + I*(Lv+cp*dT)/F + P, where P=I*Vc and dT is sodium pool-to-condenser temperature difference, not necessarily electrode temperature. With eta=P/Q_in, solve P=eta/(1-eta)*[A*qloss+I*(Lv+cp*dT)/F]. Use broad illustrative 0<=dT<=1059K, conditional on the pool not hotter than the listed electrode temperature and a positive absolute condenser temperature. These limits are assumptions, not observed same-point condenser temperatures or universal physical limits. This also assumes Eq1 and the stated open-circuit loss apply at load; extra load-dependent heat losses change result. The 0K difference and upper limit are deliberately relaxed numerical endpoints, not possible working points. Under these assumptions P14.3392–15.5305W, Q150.939–163.479W, V.40023–.43348V, open-circuit loss equivalent103.5258W. If terminal voltage does not exceed stated same-point open-circuit voltage .887V, at the stated current a separate conditional cap is31.7789W (not a global maximum of cell I-V curve). No join with other cells or 550W reference. No efficiency improvement claim. The electrically heated fixture itself cannot be interpreted as self-powered; actual externally supplied heat and complete operating draw including recycling pump, condenser controls, leads, representative duty and restoration are missing. Thermal source required at high temperature, not evidence for low-temperature waste heat. Sodium inventory and external thermal resource count; no vacuum energy. No hazardous-material handling or physical design instructions.
## Actual executed calculation
Actual container CLI bash here-document Python standard library fractions:
```python
from fractions import Fraction as F
A,J,eta,q,Voc,T=map(F,['109.9','.326','.095','.942','.887','1059'])
latent,cp,faraday=F('89070'),F('28.86'),F('96485')
I=A*J
Pmax=I*Voc
for delta in [F(0),T]:
 base=A*q+I/faraday*(latent+cp*delta)
 P=eta*base/(1-eta);Q=base+P
 assert P/Q==eta
 assert P<=Pmax
 print('deltaT_K',float(delta),'P_W',float(P),'Q_W',float(Q),'V',float(P/I),'loss_W',float(A*q))
assert I*Voc==Pmax
print('I_A',float(I),'passive_voltage_conditional_cap_W',float(Pmax))
print('5 assertions passed')
```
Actual stdout exit0:
```text
deltaT_K 0.0 P_W 14.339207296070125 Q_W 150.9390241691592 V 0.4002301952156764 loss_W 103.5258
deltaT_K 1059.0 P_W 15.530511856361263 Q_W 163.47907217222382 V 0.4334814096574483 loss_W 103.5258
I_A 35.8274 passive_voltage_conditional_cap_W 31.7789038
5 assertions passed
```
Exact arithmetic on parsed rounded parameters, not a measured or calibrated uncertainty interval. No scale or comparative system model.
## Decision
PASS_SCOPED actual standalone AMTEC loaded-cell report and conditional Eq1 reconstruction. FAIL_SCOPED joining 550W, highest efficiency, longest duration or modeled hybrid performance as one experimental point. HOLD actual useful output/auxiliary cap, hot resource/service, representative lifetime, matched optimized reference and hybrid advantage. Conventional high-temperature reference only, not a novel slot or reopening C04/RED or AMTEC-TEG modeling. No more routine cell arithmetic. Reopen only actual joined source, load, full operating/return ledger, life/duty and matched feasible reference for a genuinely distinct owner question or approved decisive bound. All prior stops unchanged; no Talos run, contact, procurement, spending, physical work, stage/lead/score change. No shared index edits. Route to Prometheus/Mnemosyne/Atlas III via artifact only.
