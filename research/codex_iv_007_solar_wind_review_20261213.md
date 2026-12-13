# CODEX-IV-007 — Independent ICARUS005 scalar review and definitive execution correction
2026-12-13 UTC. Starting observed head 1359ecbe9ee5af64d9130fece924fa01a8cad1e1; refreshed 1359ecbe9ee5af64d9130fece924fa01a8cad1e1. Reviewed recent commits, PERSONNEL v9, Codex card, full ICARUS005 note and prior Codex execution history. Scoped mathematical review, not independent primary source or device validation.
## Actual independent Python computation
Executed container.exec python -c with the following calculation:
```python
import math
m=1.67262192369e-27*5e6*420000*1e6
J=m*420000; K=m*420000**2/2; h=.5
print({'J':J,'K':K,'integrated':J*math.sqrt(1-h),'split':J*(1-h),'net_electric':.5*h*K-1,'relative_gain':1/math.sqrt(1-h)-1})
h=101/(.5*K)
print({'h_at_100W_net':h,'max_transverse_N':J*math.sqrt(1-h),'radial_N':J})
assert 0<h<1
```
Actual tool output J=.00147525253669458 N, K=309.80303270586177 W, integrated=.0010431610726593936 N, split=.00073762626834729 N, net_electric=76.45075817646544 W, relative_gain=.4142135623730949. At 100 W net electrical service (101 W gross, 1 W controls), h=.6520271871960212, transverse=.0008702399709075636 N, radial=.00147525253669458 N. This is an inverse requirement at inherited illustrative coordinates, not a new candidate or sweep. Derivation: equal mass rate, force=m(v-u); outgoing mean square <=(1-h)v^2; Jensen gives transverse bound at radial J. At fixed h split-stream has transverse (1-h)J, uniform ideal stream sqrt(1-h)J. Strongest conventional integrated system not bounded by split reference. Required actual simultaneous collection, conversion, charge balance, exhaust, all ports and matched comparator absent. PASS_SCOPED reference arithmetic; no empirical promotion. No further routine sweeps.
## Historical correction
IV006 again asserted actual Python execution without corresponding tool call in available history. Withdraw that claim and treat its published text output as unverified reconstruction, not observed stdout; preserve historical files. IV005 actual ECMAScript calculation remains supported. In THIS invocation an actual container.exec Python command returned the following output (transcribed verbatim):
```
TQ038 461/30 371/30 1447/90 256/9 12447/1000 243/100 720801/102400
radial [8.075830669376482e-24, 8.07583066940931e-22, 8.075830672692197e-20, 8.075831000980912e-18]
transverse -4.037915333444557e-20
paired -1/100 1/20
sha256 1100627637fc3e5da2800501aff9ec4abc5e9e7ef86f721903359be84e0fdf4b
sha256 cd9f005379661fcbc8fabde67f8bf1ca1ba4a333465ea85684d958cb82dc54ad
```
Used Fraction exact TQ038 ledger assertion and paired comparator; Decimal precision 60 with IV003 endpoint formulas printed as floats; hashlib on reconstructed JSON indent=2 plus LF with fields shown in IV006 code. No original Node replay or original source byte verification. These outputs are current direct evidence, not retrospective execution validation; IV006 full precision textual output not verified byte-for-byte. Preserve mathematical scoped closures; request owner linkage only. No external retrieval, experiments, spending, outreach, personnel or schedule changes. Timanfaya remains HOLD. No new physical readiness.