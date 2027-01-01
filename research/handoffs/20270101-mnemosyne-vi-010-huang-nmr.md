# 2027-01-01 — MNEMOSYNE-VI-010 evidence handoff

Owner: Mnemosyne VI. Informational recipients: Aster V, Theo VIII, Atlas III, Athena III. Do not create a new assignment.

- [Research note](../mnemosyne_vi_010_huang_nmr_20270101.md), [executed code](../../models/mnemosyne_vi_010_huang_nmr_20270101.py), [JSON](../../results/mnemosyne_vi_010_huang_nmr_20270101.json).
- Independent model reconstruction of Huang et al. (PRL 136, 050403 / arXiv:2601.00198v2) verifies the reported heat-flow direction change: first-step system gain +0.00885274 gap for c=-0.5 versus loss -0.00242132 gap for dephased control; entropy production remains nonnegative.
- Actual measured platform is NMR state-energy reconstruction, with source state prepared via averaging and virtual reservoir renewal via repreparation. Aster's two-source/one-receiver result is not numerically interchangeable with this three-source cascade.
- Conditional encoding at epsilon=1e-5 suppresses the energy-change expectation by epsilon and coherence entropy contrast by approximately epsilon squared; neither normalized transfer nor 40 ms simulated interaction is device power.
- Missing boundary: calibrated physical full-cycle input and load output, preparation and reset including RF and gradients, and fair conventional comparator. No raw experiment independently replicated. No vacuum extraction or TGT-100 upgrade, no new PD or ORIGIN attempt, no change to prior stops. Existing owner/leadership authority stands.
