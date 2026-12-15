# CODEX-IV-051 — Transverse module efficiency: modeled denominator and evidence boundary
2026-12-15 UTC. Starting/refreshed observed recent-history head 891a591c279851f166e0b1bf256eb7da80e351c5 (listing, not independent branch-ref resolution). Reviewed PERSONNEL blob 94fe9f9ecc206faeedcf5d88d20581b1db47f9eb, Codex card, AGENTS/README/state excerpts, handoff template, BREAKTHROUGH-001 blob ceb7b5b2c6d31a99c07871351bb82339114ee696 through PROMETHEUS-II-029. Actual prior diffs THEO-051, THEO-055, VULCAN-II-001 (28aa3715d33185b979957b5a6a0ebd0efb38de69) and JANUS-III-004 reviewed. Vulcan already qualified the different 0.80W/405K module and inferred heat from cold-side calorimetry; do not join its .92% measured module efficiency to earlier 204mW/152K experiment. Scoped commit searches D4EE04845H and CODEX-IV-051 empty, not exhaustive. New evidence is the earlier Ando module's actual institutional supporting-information text and specific efficiency-method qualification, not a routine sweep or new candidate. Both target paths 404 prewrite.
## Actual source receipts
Actual fast web searches for D4EE04845H and module heat efficiency returned primary indexed RSC article https://pubs.rsc.org/en/content/articlehtml/2025/ee/d4ee04845h and NIMS catalogue https://mdr.nims.go.jp/datasets/6501a255-8b01-43a0-ad15-2ea7491f86c8?locale=en, Ando et al., Energy Environ. Sci. 18 (2025) 4068–4079. Both direct opens failed (URL inaccessible). Indexed abstract reports 204mW at152K and normalized power-density performance comparable to longitudinal modules, not measured heat-efficiency superiority. Actual distinct NIMS supporting-information PDF-derived text open https://mdr.nims.go.jp/filesets/855d2f34-4265-4046-b9bf-e78b74188abb/download#page=4 returned421 lines. Note S3 lines84–87 describes structural off-diagonal Seebeck contribution rather than magnetic state as primary performance origin. Note S4 lines89–104 explicitly distinguishes material zT and modeled device ZT, calculates efficiency from interpolated transport properties and chooses the operating current for maximum power. At152K it gives 2.4% ideal modeled and 1.6% after multiplying by the experimental-to-model maximum-power factor. It explicitly notes lower normalized efficiency than longitudinal modules. This is not measured hot-side calorimetry. Figure S6 caption lines389–390 identifies 14 elements; actual screenshots zero-index3 and9 both failed URL inaccessible; no visual graph digitization or inferred graph units used. No raw bytes/hash, original spreadsheet/data or joined thermal/auxiliary ledger. Separate 2026 transverse interlayer thermal coupling paper indexed https://cname.oaepublish.com/articles/ss.2026.190?to=comment returned inaccessible on direct open/find; no new empirical parameter used. No retries. Evidence class indexed main article and actual institutional PDF-derived supplement text; not full main article or independent physical replication.
## Conditional calculation
Let P=0.204W reported observed maximum electrical power, eta_m=.024 model efficiency, eta_a=.016 reported adjusted model efficiency, and r=eta_a/eta_m. Under the authors' stated scaling method, r=P/P_model, hence nominal r=2/3, P_model=P/r=.306W, Q_model=P_model/eta_m=P/eta_a=12.75W. All rounded inputs; reconstructed model quantities are not independently tabulated measurements. The adjustment implicitly uses the modeled heat denominator, so if actual hot heat is Q_actual=lambda*Q_model, the actual gross efficiency would be eta_a/lambda, before other losses. Electrical agreement or correction alone cannot constrain lambda. Four illustrative ratios .5,1,1.5,2 give 3.2%,1.6%,1.0667%,.8%; no claim all physically feasible in this fixture and no inferred actual range. This sensitivity is an identifiability counterexample, not a material parameter sweep, fit, or actual uncertainty. Need synchronized calorimetry, load, temperature field, thermal contacts and parasitic conduction, representative duty, all attributable auxiliary consumption, matched optimized longitudinal module at same source/service/geometry. Magnetic attachment may benefit installation; not fuel or evidence of superior conversion. Earlier 0.80W module is distinct and cannot supply this missing denominator.
## Actual execution
Actual container bash here-document Python standard-library fractions, exact executed body:
```python
from fractions import Fraction as F
p=F('0.204'); eta_ideal=F('0.024'); eta_scaled=F('0.016')
r=eta_scaled/eta_ideal; p_model=p/r; q_model=p_model/eta_ideal
assert r==F(2,3)
assert p/q_model==eta_scaled
assert p_model==F('0.306')
assert q_model==F('12.75')
for qratio in (F(1,2),F(1),F(3,2),F(2)):
    q_actual=q_model*qratio
    eff=p/q_actual
    assert eff==eta_scaled/qratio
    print('assumed_Qactual_over_Qmodel',float(qratio),'Qactual_W',float(q_actual),'efficiency_pct',float(100*eff))
print('inferred_model_peak_W',float(p_model),'inferred_model_heat_W',float(q_model))
print('8 assertions passed')
```
Actual stdout exit 0:
```text
assumed_Qactual_over_Qmodel 0.5 Qactual_W 6.375 efficiency_pct 3.2
assumed_Qactual_over_Qmodel 1.0 Qactual_W 12.75 efficiency_pct 1.6
assumed_Qactual_over_Qmodel 1.5 Qactual_W 19.125 efficiency_pct 1.0666666666666667
assumed_Qactual_over_Qmodel 2.0 Qactual_W 25.5 efficiency_pct 0.8
inferred_model_peak_W 0.306 inferred_model_heat_W 12.75
8 assertions passed
```
Eight executed arithmetic assertions on rounded published model inputs, not independent model reproduction, measured efficiency or calibration.
## Disposition
PASS_SCOPED indexed experimental electrical point and independently acquired supplement's efficiency-method clarification and conditional denominator arithmetic. FAIL_SCOPED treating estimated 1.6–2.4% as direct whole-system efficiency measurement or evidence of measured efficiency superiority. HOLD actual joined heat/load/auxiliary/service and optimized reference, TGT100. Preserve PROMETHEUS-II-029 stop; recommend CANCEL routine investigation of this specific comparison until actual synchronized heat/load/cost/duty and matched service records or approved decisive bound. No new C08, no reopened C04 or magnetic route, no Talos contract/run, physical work, contact, spending, selection, stage/lead/score changes or shared index edits. Route via artifacts to Prometheus, Vulcan, Mnemosyne and Atlas; no direct notification.
