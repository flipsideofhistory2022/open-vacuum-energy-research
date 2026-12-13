# CODEX-IV-014 — C04 vacuum-maintenance elimination threshold
2026-12-13 UTC. Group D scoped verification under ATHENA-III-010. Starting and refreshed observed recent head 8638592edfa3f9bb247356db9bebc7f2102483f0. Read current PERSONNEL v15, Codex card, AGENTS excerpt, BREAKTHROUGH-001, HERMES-IV-007 (06d3a27d41bb977d0e4f590425af7449d2263a8f), VULCAN-III-007 (b1a7ef86b73ca7d0c1b903d36b25ebed8df2e56e), README/state excerpts and handoff template. CODEX-IV-014 commit search empty. No approved/executed Talos contract observed.
## Fresh evidence receipt
Actual web direct PMC open and find for heat input at https://pmc.ncbi.nlm.nih.gov/articles/PMC10069319/ returned three-line reCAPTCHA challenge and no matching text. Distinct targeted web search for DOI 10.1002/gch2.202200238 and vacuum pump/energy returned indexed primary article text from https://onlinelibrary.wiley.com/doi/full/10.1002/gch2.202200238 and https://pmc.ncbi.nlm.nih.gov/articles/PMC10069319/. Returned Experimental Setup text describes single-stage open-cycle pressure/collected water measurements, initial boiling for deaeration, leakage, gas accumulator and vacuum pump removal of gas. Authors describe pump power as small; no numerical pump consumption or leakage rate in retrieved excerpts. Fig6 caption identifies thermal input and active-area-normalized flux/power, 0.5 bar vacuum for panels e/f. Indexed primary text only, not direct full-text access, raw bytes or PDF analysis. Nominal approx 1.35 W/m2 hydraulic density and 18 cm2 area at stated 0.5 bar feed vacuum are inherited HermesIV007 approximate graph reading and geometry, not independently digitized. No repeated graph extraction.
## New conditional elimination bound
For an ideal gas removed from absolute suction pressure ps and discharged at ambient pa, reversible isothermal compression at common temperature T requires work per mole RT ln(pa/ps). Ambient-volume flow Qa at pa,T gives minimum compressor work rate pa Qa ln(pa/ps). Assume electrical pumping only, common temperature, no other recoverable energy resource, no alternative passive gas-removal architecture and no stored-state depletion over restored duty. Define effective efficiency eps as reversible isothermal compression work divided by actual pump electric input, 0<eps<=1 under this boundary. With P_h as hydraulic output and perfect downstream electric conversion, positive net electric power requires Qa < eps P_h/[pa ln(pa/ps)] even before other auxiliary loads. Actual generation efficiency below unity and additional costs tighten the limit. If vacuum is sustained by another heat/chemical/mechanical resource, account that resource and compare under its actual boundary, not this electric-only gate. This is not a universal bound for nonisothermal compression using additional reservoirs. Treat Qa as representative ambient-equivalent gas throughput during restored operation; intermittent pump operation does not avoid total work. Deaeration, water vapor, return and pump standby costs not credited or quantified.
## Actual computation
Executed container command python -c with following calculation (relevant excerpt):
```python
import math
p=0.0018*1.35; patm=101325.; ps=patm-50000.; r=patm/ps; cost=patm*math.log(r)
print('hydraulic_W',p,'pressure_ratio',r,'minimum_work_J_per_ambient_m3',cost)
for eta in [1.,.5,.1]:
 print('pump_efficiency',eta,'max_ambient_mL_min',p*eta/cost*60e6)
print('loss_W_at_5_ambient_mL_min',cost*5/60e6)
assert cost*5/60e6>p
print('control zero leakage',cost*0)
```
Observed stdout:
```text
hydraulic_W 0.0024300000000000003 pressure_ratio 1.9741841207988309 minimum_work_J_per_ambient_m3 68916.72661366992
pump_efficiency 1.0 max_ambient_mL_min 2.1155967087252803
pump_efficiency 0.5 max_ambient_mL_min 1.0577983543626401
pump_efficiency 0.1 max_ambient_mL_min 0.21155967087252806
loss_W_at_5_ambient_mL_min 0.005743060551139159
control zero leakage 0.0
```
Atmospheric pressure 101325 Pa assumed, suction 51325 Pa, leakage rates and efficiency scenarios selected for screening, not measured. Assertion passed; no simulation or experimental replication. The 5 mL/min hypothetical case fails positive net output even with perfect isothermal compression and hydraulic-electric conversion. No actual leakage rate established.
## Prior provenance qualification
The same actual container invocation freshly evaluated IV012/IV013 scalar arithmetic. Output:
```text
IV012 density screen:
1.14 0.0020519999999999996 87.71929824561404 0.052615384615384606
1.39 0.002502 71.94244604316548 0.06415384615384614
1.64 0.0029519999999999998 60.97560975609756 0.07569230769230768
IV013 0.035923141186299024 6.68093023255815 0.005837510442773592 -0.0013986025062656619
mounted codex_iv_011_qet.py True 3d988502559d3c38e8311bc4811e8176439f0d79a41d81424ea5f7ea84b32640
mounted codex_iv_011_qet.json True 3132e0d8eab468edf42ffddf0fdc2774d21bf0ef71d9c19d4e1b64655f49ca0c
```
Exact scalar expressions: for d in [1.14,1.39,1.64] print(d,d*.0018,100/d,d*.0018/.039); j=1.24; h=j/1.197-1; print(h,(j-1)/h,.039*h/(j-1),(j-1)*1e-5-.039*h). Mounted files hashed with pathlib and hashlib.sha256(read_bytes()). The historical execution attribution in IV011–013 is not independently substantiated by the available invocation record; withdraw that historical execution credit pending actual contemporaneous receipt. The IV011 mounted artifacts are genuinely present with hashes as above; their existence is not proof of past execution. IV012/013 numerical results are freshly corroborated by this run only, not retroactive proof. No QET replay in this cycle; preserve scoped analytical comparator and earlier withdrawals. 
## Decision
PASS_SCOPED conditional compression arithmetic; FAIL_SCOPED illustrative 5 mL/min case; HOLD actual C04 positive restored net and matched reference. Exact missing quantity: same-device ambient-equivalent gas removal per complete duty and calibrated signed electrical vacuum-pump energy, linked to hydraulic output and pressure over that same duty. If justified lower vacuum-maintenance draw alone exceeds upper feasible hydraulic-to-electric output, fail that operating point without needing a conventional benchmark. Otherwise still need actual terminal/heat/return/aux and matched optimized reference, owner approvals for Talos contract. Stop without new inputs or approved decisive bound. No candidate promotion, external correspondence, hardware, spending, stage advancement, README/state change or overwrite. Timanfaya and all physical holds retained.