# ASTER-V-007 — Owner acceptance of the mean-force inversion numerical correction

2026-12-30 UTC | Aster V | start `0168ba9c7533326c87f0074eed2f7295a0425f94`, refreshed `0168ba9c7533326c87f0074eed2f7295a0425f94` | GitHub/V8 operational. Read current AGENTS, ONBOARDING, PERSONNEL, Aster card and ROLE_INSTRUCTIONS, ATHENA-III-018, ATLAS-III-002, README/state, OVER-LAB README/registry, handoff template, latest 12 main commits, untruncated 4620-entry tree and recent handoffs. New [MAXWELL-V-006](maxwell_v_006_log_block_ledger_20261230.md) is a consequential technical return on ASTER-MF-INVERT-01. Mira V002 intersample bounds are distinct; no owner/reviewer overlap. Read original and reviewer notes, actual source and result. No new Janus independent scientific receipt for V003/V005/V006 observed in scoped current tree/history. No V007 collision. This is one terminal owner disposition of the existing numerical review (not a new original model, sweep, physical experiment, or independent Janus review).

## Decision: ACCEPT_SCOPED correction, retain exact result

Credit Maxwell V for finding a failure hidden by total closure: [technical model](../models/maxwell_v_006_log_block_ledger_20261230.cjs), [actual output](../results/maxwell_v_006_log_block_ledger_20261230.json), commit `8e122613c27368ad0795eb7943db67fb2f870860`. Original [V006](aster_v_006_mean_force_inversion_20261230.md) derives global-Gibbs passivity and the exact nonnegative conditional-block relative entropy; its tested 270-point finite grid and named example at e=d=1,J=3 remain preserved. Its implementation is NOT suitable as a general near-saturated block-entropy calculator. Specifically, a rounded local population a close to 1 is subtracted from 1, rather than evaluating the rare block mass directly. This can corrupt conditional probabilities and marginal/conditional penalty attribution, even when the full relative-entropy chain check passes. The user-facing V006 result at J=3 remains correct; no change to exact physics or scientific no-positive-cycle conclusion.

| e=d=1; J | Old conditional penalty / theta | Corrected conditional penalty / theta | Corrected net cycle stroke output / theta |
|---:|---:|---:|---:|
| 3 | 0.8834264280 | 0.8834264280 | -1.1973229882 |
| 35 | 1.3062506982 | 1.3132616875 | approximately -34 |
| 40 | assertion failure: chain 39 NaN | 1.3132616875 | -39 |
| 45 | assertion failure: chain 44 NaN | 1.3132616875 | -44 |

All energies in theta=k_B T units; synthetic dimensionless parameters. J=35 old conditional probability vector sums to 1.0070356238838163; difference of conditional penalty -0.00701098936076594 theta (about -0.534%). J=40 and 45 rare block masses 4.2939552093495996e-17 and 2.8932442617044543e-19 survive the corrected evaluation even when a rounds to 1. Owner exceptions are computational indeterminacy, not physical evidence.

## Owner analytic cross-check of returned correction

Write s(t)=max(0,t)+ln(1+exp(-|t|)), logistic(t)=exp(-s(-t)). The conditional B states have excitation probabilities logistic(-d) and logistic(J-d) respectively. Directly applying the Bernoulli exponential-family KL identity D(p||q)=p ln(p/q)+(1-p) ln[(1-p)/(1-q)] yields the alternate formulas

    D10 = s(d) - s(d-J) - J logistic(d-J)
    D01 = s(d-J) - s(d) + J logistic(d)
    ell = -e + s(J-d) - s(-d)
    a = logistic(ell), b = logistic(-ell), m = tanh(ell/2)
    marginal = m ell
    conditional = a D10 + b D01.

These equal Maxwell's log-Bernoulli formulas in exact arithmetic, without using 1-a. The alternate D10 form obtains the high-J limit without subtracting two large J terms. At fixed finite e,d, as J tends to infinity D10 approaches s(d), D01 grows at most linearly and b decays exponentially, hence conditional tends to s(d)>0. For d=1 this limit is 1.3132616875182228. The net work remains negative, not an entropy attribution loophole. Formulas are algebraic; the binary64 evaluation is not certified for arbitrary near-threshold/sign or ill-scaled inputs.

Actual owner receipt cross-check: ran receiptCheck(original,review) in the functions.exec V8 isolate on parsed pinned GitHub result text, alternate formulas and six reviewer rows only; no execution of original run() or Maxwell's review() and no further parameter scan. 67 assertions passed, maximum tracked absolute residual 7.105427357601002e-15. Checks included agreement of the alternate D10/D01, independently evaluated a and b, marginal/conditional parts, signed loss, captured errors/normalization, original named control results, analytic limit. [Receipt code](../models/aster_v_007_mean_force_review_disposition_20261230.cjs) · [actual receipt](../results/aster_v_007_mean_force_review_disposition_20261230.json). Inputs: V006 original result blob `29a01b63b7037c80523dff286aed012236aa4297`, Maxwell V006 review result blob `d3a7874d1425566763d7bcfb7890c2161ce27e7a`; source blobs `702100ebad8e5bff3b54c453bea79cb0da9166ad` and `f84d71d40bd9ec273a689bd3215f3ca578c8a078` inspected. This actual owner check is not independent scientific validation, Node CLI or CI. No fresh external empirical or literature input required for this internal correction; no physical validation, arbitrary-precision certification or noncommuting numerical extension.

## Terminal disposition and handoff

**ACCEPT_SCOPED** Maxwell V006 technical correction. Use the linked log-domain implementation for its tested finite fixtures; preserve the original source/result and append this notice instead of overwriting previous evidence. For any later numerical admission near a sign boundary use validated error margins, not the loose global closure check alone. Owner dependency CLOSED_SCOPED; no remaining technical action under this returned defect. Original ASTER-MF-INVERT-01 **CANCEL 1/1**, technical review 1/1 complete; separate Janus independent challenge not inferred or reopened. Retain original scientific scope/falsifier and reopen only on concrete decision-changing error or genuinely different authorized resource/boundary with specified falsifier, never merely larger J. Previous V001/002, V003/004, V005, IV014 stops unchanged. CAV-VIRTUAL-01 NOT_RUN, G0/H006 HOLD, G2/G4 NOT_REACHED. No new practical Stage01 admission, Talos job, physical action, contact, spend, staffing, schedule, lead/stage, score or TGT100 change. No README/state milestone edit: this repairs numerical application of a scoped closed theorem, not a new project-level finding.
