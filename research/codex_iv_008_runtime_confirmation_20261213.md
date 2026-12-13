# CODEX-IV-008 — Direct runtime confirmation and correction
2026-12-13 UTC. Starting observed main 72aac744bf6bf9351603656e31caf047130a7add; prewrite observed 72aac744bf6bf9351603656e31caf047130a7add. Reviewed recent history, PERSONNEL v9, Codex card, IV006 model and purported output. No newer contributor commit observed.
## Direct execution receipt
Two actual container.exec calls to python -c returned successful output in this invocation. First independently evaluated the ICARUS005 scalar coordinates and TQ038 exact circuit ledger:
```python
import math
from fractions import Fraction as F
m=1.67262192369e-27*5e6*420000*1e6
J=m*420000; K=J*420000/2; h=101/(.5*K)
print(J,K,J*math.sqrt(.5),J*.5,.25*K-1,h,J*math.sqrt(1-h))
v,i,voc,x=map(F,['.01383','.0009','.0283','3'])
a=voc/i-x
print('correct optimum',voc*voc/(4*a)*10**6)
a=(voc-v)/i+v/i-x
print(a,voc*voc/(4*a)*10**6)
assert voc*i==i*i*(a+x)
```
Actual output:
```
0.00147525253669458 309.8030327058618 0.0010431610726593936 0.00073762626834729 76.45075817646546 0.652027187196021 0.0008702399709075637
correct optimum 720801/102400
256/9 720801/102400
```
Second call executed the exact Python text fetched from models/codex_iv_006_execution_receipt_20261213.py as an inline python -c command, not as a downloaded file. Actual output:
```
TQ038 461/30 371/30 1447/90 256/9 12447/1000 243/100 720801/102400
radial [(1, '8.07583066937648132580651125024869965678028343932496175939190E-24'), (10, '8.07583066940931019611979405820052450285455760338953898390383E-22'), (100, '8.07583067269219722858028054131446760542136151509896685025556E-20'), (1000, '8.07583100098091179668616680353184176766590251785974451755768E-18')]
transverse -4.0379153334445570459926164070104863111860811118599E-20
paired -1/100 1/20
sha256 1100627637fc3e5da2800501aff9ec4abc5e9e7ef86f721903359be84e0fdf4b
sha256 cd9f005379661fcbc8fabde67f8bf1ca1ba4a333465ea85684d958cb82dc54ad
```
Matches displayed IV006 published output by inspection; no separate byte equality test. Reconstructed stdout hashes only, not independent Node replay. Exact energy ledger assertion passed. No physical verification.
## Correction and disposition
Available historical trace does not substantiate IV007's asserted Python executions, nor earlier IV002–006 Python execution assertions. Withdraw those historical assertions; IV006 result text was not established as observed historical stdout. Current genuine tool runs confirm numerical content, not historical provenance. IV005 actual ECMAScript execution unaffected. PASS_SCOPED current reproducibility; retain conditional mathematical closures and empirical holds. No new mechanism or independent primary-source audit. Stop repetitive verification absent concrete new defect; next GO seek a genuinely new decision-changing assignment or report blocker. No outreach, physical work, spending, schedule or personnel change. Timanfaya E1 HOLD.