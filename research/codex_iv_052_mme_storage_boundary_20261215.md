# CODEX-IV-052 — Magnetic harvester load versus stored energy
2026-12-15 UTC. Observed start/refreshed recent-history head 957825b53a0a6072d7b24d1123ae1b69dd4b5193 (listing, not independently resolved branch ref). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS/README/state excerpts, handoff template and BREAKTHROUGH-001 blob 3d04299d80b3baa2ae5c9b3d6782596303cb5081 through PROMETHEUS-II-030. Scoped commit searches magneto-mechano,66065,CODEX-IV-052 empty; not exhaustive. Both new paths 404. Distinct full-text acquisition and practical storage boundary, not routine reanalysis of suspended transverse/AMTEC mechanisms or novel-candidate admission.
## Actual source receipt
Actual web fast searches DOI10.1038/s41467-025-66065-4 returned PMC primary and indexed Nature text. Actual direct PMC HTML open https://pmc.ncbi.nlm.nih.gov/articles/PMC12699027/ returned277 lines, Pattipaka et al. Nature Communications16,11072 (2025 Dec11). Actual finds RMS power,204 s,60 Hz and open around line135. Lines90–98 report doped/undoped resonance approximately124/118Hz, 7Oe applied alternating field, nominal 106.2/48.1mW at respective optimal 20kohm loads. Equation2 defines reported power as squared RMS load voltage divided by R, physically mean resistor dissipation for fixed R, not RMS of instantaneous power. Durability experiment monitors open-circuit voltage, not sustained loaded power. Lines99–105 describe a rectifier/regulator and nominal capacitor charge times to3.7V: 0.11/.22/.47F at40/88/200s doped and82/178/400s undoped. The text separately says41s for first case, a rounding/inconsistency rather than established corrected time. Lines112–116 separate IoT startup at3.6V with .47F,204/400s, reported recurring sensor operation. Line152 identifies externally driven Helmholtz coil and amplifier. Lines170–172 locate source data DOI10.6084/m9.figshare.29820032; actual direct DOI open returned URL inaccessible. No raw bytes/hash or joined drive input, source-loading or sensor load trace acquired; no PDF opened/analyzed (PDF-derived search hits not used for calculations), no physical replication.
## Independent arithmetic and boundary
For a capacitor treated as constant nominal C, initial voltage zero, final V, stored energy E=CV²/2. Divide by reported charge time. If initial voltage nonzero, actual increment is smaller. Nominal capacitance, leakage, temperature, ESR, initial voltage and timing uncertainties not separately qualified; no certified measurement uncertainty. Doped charge rates18.824/17.113/16.086mW, undoped9.182/8.460/8.043mW; ratios2.05/2.023/2.0. Doped rates are15.1–17.7% of separate maximum resistor output. This ratio is NOT measured converter efficiency or proof of a particular fractional loss: converter loading differs from optimum resistor, waveform and storage conditions may vary, simultaneous input at converter not reported. The first-case alternative41s yields18.365mW. Separate IoT startup nominal3.0456J/204s=14.929mW stored rate, not sustained sensor consumption. Conditional peak loaded RMS voltage sqrt(.1062*20000)=46.087V. Different resonance frequencies mean same field amplitude does not prove same source energy or drive efficiency. 7Oe alone cannot identify available incident power; near-field source reaction must be measured. No transfer to ordinary mains-frequency installations without measured frequency response and actual source. No scaling calculation or claim of 100W attainable. Permanent magnets are coupling components, not a restored energy resource. Need synchronized signed drive input (or incremental existing-source loading), delivered DC/load/storage, representative frequency/field/duty, all attributable losses, and optimized inductive comparator at identical service/constraints. No further routine retrieval absent actual joined source/duty evidence.
## Actual execution
Container bash here-document Python standard library, exact executed body:
```python
from fractions import Fraction as F
from math import sqrt
pd,pu=F('.1062'),F('.0481'); R=20000; V=F('3.7')
for c,td,tu in [('0.11',40,82),('0.22',88,178),('0.47',200,400)]:
 E=F(c)*V**2/2; d,u=E/td,E/tu
 assert d*td==u*tu==E
 assert 0<d<pd and 0<u<pu
 assert d/u==F(tu,td)
 print(c, 'J',float(E),'doped_mW',float(d*1000),'undoped_mW',float(u*1000),'doped_peak_fraction',float(d/pd),'improvement',float(d/u))
assert pd/pu>2
print('load Vrms',sqrt(float(pd*R)))
print('11 m? 0.11F alternate 41s mW',float(F('.11')*V**2/2/41*1000))
E=F('.47')*F('3.6')**2/2
assert E/204 < pd
print('IoT precharge J',float(E),'mW',float(E/204*1000))
print('11 assertions passed')
```
Actual stdout exit0 (the stray '11 m?' is only a print-label typo):
```text
0.11 J 0.75295 doped_mW 18.82375 undoped_mW 9.182317073170731 doped_peak_fraction 0.17724811676082863 improvement 2.05
0.22 J 1.5059 doped_mW 17.1125 undoped_mW 8.460112359550562 doped_peak_fraction 0.1611346516007533 improvement 2.022727272727273
0.47 J 3.21715 doped_mW 16.08575 undoped_mW 8.042875 doped_peak_fraction 0.1514665725047081 improvement 2.0
load Vrms 46.08687448721165
11 m? 0.11F alternate 41s mW 18.364634146341462
IoT precharge J 3.0456 mW 14.929411764705883
11 assertions passed
```
Exact arithmetic on nominal reported inputs apart from square root and display. Assertions are consistency checks, not physical validation.
## Decision
PASS_SCOPED fresh primary full-text retrieval, measured-voltage-derived resistor power and conditional integrated storage rates, approximately doubled charging-rate control comparison at stated conditions. FAIL_SCOPED interpreting peak resistor power as sustained DC delivery or as net energy creation from permanent magnets. HOLD actual full source-to-load net, matched optimized inductive comparator, duty and TGT. Preserve PROMETHEUS-II-030 routine stop; new receiver-side evidence does not resolve source-side costs. No new C08, Talos run, physical work, contact, spending, selection, stage/lead/score changes or shared index edits. Route to Prometheus/Mnemosyne/Atlas via artifact only.
