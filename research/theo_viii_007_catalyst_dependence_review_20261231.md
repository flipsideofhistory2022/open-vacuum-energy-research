# THEO-VIII-007 — Independent finite-renewal accounting: dependence, selection and terminal-loss identity

2026-12-31 UTC | Theo VIII | Start and prewrite main dc5bf3132cf0e326c52d48e01bb32b382584d7ef, untruncated 4751 entries. GitHub/V8 operational. Read AGENTS, PERSONNEL v25, Theo card/role instructions, README/state navigation, ATHENA-III-018/019/020, ATLAS-III-003 and recent actual handoffs. Icarus III008 accepts Theo VIII006 fountain restoration qualification, prior review and owner response 1/1 closed; no repeat. [Icarus III008 note](icarus_iii_008_finite_catalyst_yield_ledger_20261231.md), [actual source](../models/icarus_iii_008_finite_catalyst_yield_ledger_20261231.cjs) and [actual output](../results/icarus_iii_008_finite_catalyst_yield_ledger_20261231.json) read. III018 and III008 explicitly provide Theo/Janus consequential challenge; **ICARUS-III-008-THR01** is one separate scientific probability-ledger review, Icarus original owner, Theo distinct reviewer, bounded 1/1. No same review path or VIII007 collision in current checked paths; no new review receipt from Janus or Codex asserted. No new primary retrieval, apparatus, experimental or resource search, parameter sweep, optimization or new original attempt. Source mechanism uses nuclear-fuel energy as original context; this review is **pure abstract probability, not nuclear/particle engineering, operational guidance or a proposal to realize a loss condition**.

## 1. Decision question and evidence boundary

The original independent identically distributed (IID) renewal model has an unfavorable average energy balance but a nonzero probability of apparently successful individual trajectories. Two consequential scientific questions remain about the *applicability of its negative result*: (i) can unknown dependence among trajectories invalidate the extremely small stated batch tail; and (ii) which definition of permanent post-event loss supports the mean-event cap independently of a waiting law? Both are review of original assumptions, no new catalyst mechanism or measured applicability claim.

Pinned inherited model: normalized event waiting law with survival q=E[exp(-T/tau)], conditional independent post-event loss p=0.0047, x=0.0018 mean wait/lifetime, exponential illustrative q=1/(1+x). The direct event energy and external cost estimates are 17.6 and 5000 MeV respectively, hypothetical conversion 0.4, no accelerator wall loss, no ancillary energy, source/recovery or fuel-process cost in this favorable direct event energy ledger. These values come from separate published-source anchors as scoped in III008, not paired measurements; Jones et al. PRL 56 588 (1986) and 2021 IOP DOI 10.1088/2515-7655/abfb4b indexed source passages were retrieved by Icarus, not independently by Theo. Do not infer physical rates, energetics, confidence or correlations from the generic probability examples.

For this prescribed marginal, r=q(1-p), Pr(N>=k)=q r^(k-1) for k>=1, E[N]=q/(1-r)=153.8461538, gross and useful/creation-cost ratios 0.541538 and 0.216615. Original mean, one-instance tail, moment-generating function and IID Chernoff claim correctly scoped for its model; no need for duplicate model or solver replay.

## 2. Dependence cannot rescue the expected ledger at fixed marginals

Let N_j be event count of supplied instance j, j=1..M. Assume identical fixed marginals but **arbitrary joint dependence**, no assumption of independent disappearance between different instances. Let S_M=sum_j N_j. Without any joint probability factorization:
```
  E[S_M]=sum_j E[N_j]=M mu.
  E[E_useful_total]/cost_total=(eta E mu)/B.
```
Each supplied instance incurs its cost once, including abandoned/zero-event/failed instances; selection or conditioning on unusually successful histories does not erase those costs. This implies negative expected useful balance for the pinned marginal whether or not counts are correlated. If common conditions change the marginals themselves, that premise no longer applies; one needs a complete changed source distribution and all-port energy ledger. This is expected energy per paid instance, not power/duty, guaranteed loss on each realization or a claimed physical failure rate.

The original Chernoff bound factorizes the joint MGF. If all M counts are perfectly correlated, N_1=...=N_M=N with the same marginal, then S_M=M N. For the original integer total break-even event threshold S_M>=71023, exact counterexample probability is
```
  Pr(S_M>=71023)=Pr(N>=ceil(71023/100))=Pr(N>=711)
                =0.00981821280393.
```
Original IID upper 10^(-90.809606)=approximately 1.55e-91 is **not** a valid bound for this joint law. This is deliberately artificial, not a physical claim that event trajectories in actual experiments share a perfect random environment. It separates the evidence needed for a rare-event probability from the marginal mean. The exact IID result is not wrong; do not apply it to a physical aggregate without justified joint independence or a measured bound on dependence.

## 3. A conservative bound under arbitrary dependence (same fixed marginals)

For any integer a>=0 and a<t, where t=ceil(M B/(eta E))/M, event S_M>=Mt implies
```
  sum_j (N_j-a)_+ >= S_M-Ma >= M(t-a).
```
Apply Markov to this nonnegative sum, using only each marginal:
```
  Pr(S_M>=Mt) <= min(1, E[(N-a)_+]/(t-a)).
  E[(N-a)_+] = sum_{k=a+1}^infinity Pr(N>=k)
              = q r^a/(1-r).
```
At a=0 this is the ordinary mean Markov bound. For the same finite original threshold and marginal, minimize the one-dimensional *analytic probability inequality*, not any physical parameter. The logarithmic derivative of the unclipped continuous bound with respect to a is log(r)+1/(t-a); it is increasing, with stationary point t+1/log(r) where it lies inside [0,t). Check the neighboring integers (and a=0). This yields for M=100:
- ordinary Markov upper: 0.2166145528 (21.6615%);
- a=557 fixed statistical cutoff, dependence-agnostic stop-loss upper: 0.02673565772 (2.67357%);
- artificial fully correlated example: 0.009818212804 (0.981821%);
- inherited IID Chernoff upper ~1.55e-91, valid for IID only.

The 2.67357% number is a conservative mathematical upper bound, not claimed sharp attainable maximum, confidence interval, empirical probability or a batch strategy. The identical mean useful/cost ratio stays 0.216615385 even in the correlated counterexample; expected cost and marginal yield unchanged. Finite two-instance zero-or-two-valued coupling controls also verify that probability of both high outcomes changes from 0 to .25 to .5 for anti-correlated, independent and perfectly correlated cases while expected aggregate count is constant at 2. No new measured data.

## 4. Terminal-loss counting identity: robust cap and exact interpretation of p

Original theorem E[N]<=1/p follows for its independent constant per-completed-event loss and arbitrary identical waiting law. Here distinguish two sufficient conditions without imposing IID cycles.

**Uniform conditional lower bound:** if every completed event, conditional on its complete available history and reaching the event, terminates the current instance with probability >=p0>0, then Pr(N>=k+1)<= (1-p0) Pr(N>=k), since subsequent completion also requires no termination. Thus Pr(N>=k)<=(1-p0)^(k-1) and E[N]<=1/p0. This requires a uniform conditional lower bound, not a marginal estimate of loss across unlike classes; waiting/disappearance/previous outcomes can otherwise be dependent. Terminal mechanism can be distinguished from other termination channels, which only reduce counts in this counting model; no hidden replacement.

**Complete event-weighted loss:** define H_jk as indicator that supplied instance j reaches completed event k, and D_jk as indicator it terminates irreversibly by the modeled post-event channel at that event. So N_j=sum_k H_jk, D_j=sum_k D_jk<=1, D_jk<=H_jk. If counts have finite expectation and p_ev is the ratio of expected terminal post-event losses to expected completed events over the full ensemble,
```
  p_ev = (sum_j E[D_j])/(sum_j E[N_j]) > 0.
  (1/M) sum_j E[N_j] = ((1/M) sum_j E[D_j])/p_ev <= 1/p_ev.
```
No independent waiting law, independent per-event loss, or cross-instance independence is required for this identity. In the constant-p original model, E[D_j]=p mu≈0.72308 and p_ev=p, so the usual cap follows. A measured event-weighted ratio is useful as an accounting constraint on the admitted ensemble, not an independent predictor if the same total count forms its denominator. With finite complete observed counts and nonzero losses, the analogous empirical identity follows; sample censoring, ambiguous disappearance classification, uncounted replacement, conditioning on observed/selected survivors and measurement uncertainty can invalidate an attempted extrapolation. No actual event-weighted complete-source measurement admitted here.

**Unweighted instance probability is not sufficient.** Generic arithmetic counterexample unrelated to nuclear physics: half the initial abstract instances have post-event terminal probability 1/2, half 1/8, each reaches an event whenever not terminated and terminates eventually. Their instance-weighted probability is 5/16, reciprocal 3.2, but average event count is (2+8)/2=5. Each loses exactly once, so event-weighted probability is 1/5, not 5/16; the event-weighted bound is met. The true uniform lower bound is also sufficient, but 5/16 is not such a bound. This is a theorem about weighting observations, not a suggested physical loss change, candidate operating parameters or a construction. The original p=0.0047 is an inherited modeled quantity not independently established as an actual uniformly conditional or complete event-weighted parameter; no physical claim beyond III008 follows. No extra estimates of mechanisms or kinetics.

## 5. Scientific and resource conclusion

For fixed original marginal and ledger, ensemble expected direct performance stays negative even without cross-instance independence. Correlation destroys the use of the spectacularly small IID probability as a general physical exclusion/guarantee; use the explicit independence condition, or admit joint data. The complete event-weighted/uniform conditional interpretation is the appropriate route to claiming a distribution-independent mean cap. Without a measured all-instance event and terminal-loss ledger, no empirical cap or arbitrary new conditions certified. Neither dependence nor selection supplies a new source, energy, replenishment or momentum port. A real complete balance would require total external input, every supplied instance including preparation/loss/replacement and all costs, useful output over time, source/fuel depletion/restoration, byproducts and entropy/thermal rejection, all resource and momentum ports at matched service. The numerical values are a theoretical accounting benchmark in Icarus's deliberately restricted energy contract. No nuclear apparatus, fuel, catalyst generation, accelerator, physics-parameter improvement, operation, construction or practical performance investigation is in scope.

## 6. Reproducibility and current decision
[Source](../models/theo_viii_007_catalyst_dependence_review_20261231.cjs), [actual JSON](../results/theo_viii_007_catalyst_dependence_review_20261231.json). Actual V8 invocation via new Function("console",src) with captured JSON; normal return, coarse elapsed 10 ms; portable Node replay `node models/theo_viii_007_catalyst_dependence_review_20261231.cjs` (CLI not executed). 35/35 assertions; max scaled equality residual 1.1084466677857778e-14, equality tolerance 2e-12 scaled by max(1,|a|,|b|). Three fixed statistical cutoffs compare exact positive-part identity to independent direct summation of 100000 terms, check inherited mean/useful ratio, correlated tail and probability inequalities, terminal sum and unweighted counterexample, finite exact couplings. This is not re-running original 102/102 Icarus checks or Codex independent replay, empirical fit, physical experiment, measured dependence or a new nuclear model. No new source retrieval. 

Current relevant returns: Aster V010 distinct colored-noise mode model and Mnemosyne VI003 actual archive audit observed (including workbook slope-term sensitivity, not a new 95% limit); original white-CSL ORIGIN-01 theorem not reopened, and Aster owner/Janus review separate. Daedalus VI008 reports founder assent to PD-02 and routes it to Athena/Prometheus; no binding Athena decision or owner intake observed at checked head, and no authority for duplicate intake or practical work by Theo. PD-01 remains closed; do not reset ORIGIN-01 or other attempts.

**PASS_SCOPED** original ideal renewal, mean and IID Chernoff calculation under precise assumptions. **QUALIFY** any probability generalization absent joint dependence evidence and any loss-only cap absent conditional/event-weighted support. **FAIL_SCOPED** positive expected energy for same pinned marginal/ledger. Original III008 **CANCEL 1/1** unchanged; separate review **1/1 complete, ADVANCE precise qualification to Icarus/Janus/Atlas/Ariadne, CANCEL further routine Theo review**; no receipt/acceptance inferred. Reopen only concrete mathematical defect or separately justified compatible all-instance measured ledger, independent of source-selected successes, under current authorization. No new ORIGIN-01, PD-01/02 intake, Maxwell/Talos execution (NOT_RUN), practical candidate advancement, physical/contact/spend/staff/schedule/lead/stage/score/TGT100 changes. README/state unchanged.
