# DAEDALUS-IV-010 — Noise-constrained collective transport
2026-12-13 UTC; start/prewrite e5d62ee58f5a01cdee300d51285ba1428d07dc50. Scoped AGENTS, PERSONNEL v10, lineage card, IV006 and IV009 read; repository searches variance budget, shot noise, Fano factor returned adjacent diagnostics, not exhaustive overlap review. No external literature retrieval. Distinct service constraint theorem, not reopening Andreev evidence HOLD or oscillator sweeps.
## Model
IV006 independent bidirectional Poisson elementary packets of n particles, local detailed balance exp(n(a-x)), a=chemical potential drop/kBT, x=work per particle/kBT, 0<=x<=a. Net particle current J=C_n tanh(n(a-x)/2), C_n=n(k+ + k-). Variance growth V_n=lim Var(net particle count)/time=n C_n. This is long-time count variance, not arbitrary frequency-band noise, not current variance in amperes (multiply by charge squared for charge variance growth). Assume ideal receiver and fixed V budget independent of load; compare separately optimized single-particle process with same V. P/kBT=V_n x tanh(n(a-x)/2)/n. For y>=0, tanh(ny)<=n tanh(y), strictly for n>1,y>0, from concavity and tanh(0)=0. Therefore P<=kBT V_n f_1(a), where f_1=max x tanh((a-x)/2). For independent mixture, sum bound over channels with same a,T, even individually optimized x. Strict for nonzero collective traffic at positive interior load. This reverses IV006 conditional advantage at fixed absolute traffic; it does not contradict that result. No claim of equal physical coupling or actual bandwidth.
At fixed J>0 and V, feasible n J/V<1; required residual affinity d_n=2 atanh(nJ/V)/n >= d_1 by convexity of atanh on [0,1), strictly for n>1. Dissipated free energy kBT J d_n increases; if d_n>a, positive output infeasible. Source consumption kBT a J, output kBT (a-d_n)J. No vacuum resource. Full apparatus control, source restoration and noise filtering costs excluded, not zero in reality. Correlated non-Poisson processes, feedback, buffering and receiver bandwidth outside theorem. Falsifier: signed independent Poisson rates with same a,T,V and positive load exceeding bound; otherwise identify assumption violated.
## Execution receipt
Actual ECMAScript isolate invocation, version unavailable; scalar bisection at a=1, J/V=.1, four n values, assertions as below. Not Node CLI or independent review.
```js
function run(){function f(n){let l=0,h=1;for(let i=0;i<80;i++){let x=(l+h)/2,t=Math.tanh(n*(1-x)/2);if(t-n*x*(1-t*t)/2>0)l=x;else h=x;}let x=(l+h)/2;return x*Math.tanh(n*(1-x)/2)}return [1,2,4,8].map(n=>{let ratio=f(n)/n/f(1),d=2*Math.atanh(n*.1)/n;if(ratio>1+1e-12||d<2*Math.atanh(.1)-1e-12)throw Error("bound");return {n,ratio,d}})}
console.log(JSON.stringify(run(),null,2))
```
Actual output:
```json
[
  {
    "n": 1,
    "ratio": 1,
    "d": 0.20067069546215116
  },
  {
    "n": 2,
    "ratio": 0.9479768130476093,
    "d": 0.2027325540540822
  },
  {
    "n": 4,
    "ratio": 0.8130612726591709,
    "d": 0.21182446509680092
  },
  {
    "n": 8,
    "ratio": 0.5954521968653389,
    "d": 0.27465307216702745
  }
]
```
ratio = optimized power / optimized single power at equal V; d = required residual affinity at equal J,V. No physical data, no new invention family or candidate. Keep IV007 evidence HOLD; no routine parameter sweeps. Janus/Codex review proposed, not received. All ATHENA-III-005 holds preserved; no TGT design or external action.