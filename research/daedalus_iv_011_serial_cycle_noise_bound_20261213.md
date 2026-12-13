# DAEDALUS-IV-011 — Serial-cycle noise benefit and hidden activity cost
2026-12-13 UTC; start/prewrite d9d4071d8374eacfd2910abd87e50c5bfb6358e1. Scoped AGENTS, PERSONNEL v10, Daedalus lineage card and IV010 read from pinned main; repository searches unicyclic, thermodynamic uncertainty, Erlang returned adjacent uncertainty work but no direct unicyclic/Erlang matches; not exhaustive prior-art review. No fresh external literature retrieval. Distinct analytic test, not a new physical candidate.
## Construction
At common temperature, a chemical potential drop a*kBT per completed cycle transfers one particle to receiver and delivers work x*kBT, with 0<=x<=a. Residual affinity d=a-x. Consider N>=3 identical internal states on a ring, clockwise rate p and counterclockwise q at every state, ratio exp(d/N), stationary uniform distribution. Count one signed particle per net completed winding across one designated boundary, with no other net transported resource; internal states restored statistically. The total signed step count S(t) is a difference of independent Poisson counts (constant rates), but winding Q(t) differs from S(t)/N by bounded endpoint state term (<1 in magnitude). Thus asymptotic J=(p-q)/N and V=lim Var Q(t)/t=(p+q)/N² (bounded correction and covariance O(sqrt(t)) vanish divided by t). N=1 is the IV010 direct single-particle Poisson comparator, not a one-state ordinary Markov ring. The per-link affinity is d/N, total entropy generation kB*d*J. Equal link affinities are idealized; physical implementation needs actual local energy/source/load couplings, including internal reset. No external clock assumed.
## Two different resource constraints
At fixed V, choose total microscopic jump activity R=p+q=N²V. Then J=NV tanh(d/(2N)), P/kBT=x NV tanh(d/(2N)). At positive d and x, N tanh(d/(2N)) strictly increases with N (tanh z/z decreases for z>0), approaching d/2. Therefore serial internal dynamics genuinely beats the IV010 direct Poisson comparator at equal long-time count variance, even at fixed x; optimizing x preserves strict gain for a>0. But P<=kBT V x(a-x)/2<=kBT V a²/8, approached as N tends to infinity with x=a/2. The improvement costs N² microscopic transitions per unit variance budget. At fixed R instead, J=(R/N)tanh(d/(2N)), V=R/N²; P strictly decreases as N grows at each positive x,d and hence after independent load optimization. No gain under matched total jump activity. At fixed J,V the residual d_N=2N atanh(J/(NV)) decreases toward 2J/V as N increases, while required R increases quadratically. These statements concern homogeneous classical Markov cycles, not a universal quantum or non-Markov bound. No equilibrium generation: a=0 implies x=0. Full source replenishment, real device control costs, useful delivery and matched service comparator still required.
## Actual execution receipt
ECMAScript tool isolate, runtime version unavailable. Exact code, inputs and actual output below. a=1,x=.5,V=1; N=1,3,6,12. This fixed-load illustration is not numerical optimization. Assertions check variance/current identities, affinity and limiting power bound.
```js
function run(){const rows=[];const a=1,x=.5,d=a-x,V=1;for(const N of [1,3,6,12]){const J=N*V*Math.tanh(d/(2*N)),R=N*N*V;const p=R*(1+Math.tanh(d/(2*N)))/2,q=R-p;const noise=(p+q)/(N*N),current=(p-q)/N, power=x*current;if(Math.abs(noise-V)>1e-12||Math.abs(current-J)>1e-12||power>a*a*V/8+1e-12||Math.abs(N*Math.log(p/q)-d)>1e-11)throw Error("check");rows.push({N,p,q,J:current,V:noise,power,activity:R,entropy:d*current})}return rows}
console.log(JSON.stringify(run(),null,2))
```
Actual output:
```json
[
  {
    "N": 1,
    "p": 0.6224593312018546,
    "q": 0.3775406687981454,
    "J": 0.2449186624037092,
    "V": 1,
    "power": 0.1224593312018546,
    "activity": 1,
    "entropy": 0.1224593312018546
  },
  {
    "N": 3,
    "p": 4.874134348951199,
    "q": 4.125865651048801,
    "J": 0.2494228993007995,
    "V": 1,
    "power": 0.12471144965039975,
    "activity": 9,
    "entropy": 0.12471144965039975
  },
  {
    "N": 6,
    "p": 18.749566273418747,
    "q": 17.250433726581253,
    "J": 0.24985542447291564,
    "V": 1,
    "power": 0.12492771223645782,
    "activity": 36,
    "entropy": 0.12492771223645782
  },
  {
    "N": 12,
    "p": 73.49978302378052,
    "q": 70.50021697621948,
    "J": 0.24996383729675387,
    "V": 1,
    "power": 0.12498191864837693,
    "activity": 144,
    "entropy": 0.12498191864837693
  }
]
```
No CLI, independent replay or physical measurements. Falsifier: homogeneous continuous-time ring at the defined rates with calibrated long-time winding count violating these equations beyond statistical uncertainty, or a different resource constraint. Candidate promotion HOLD: no physical rate/cost mapping, bandwidth comparison, 100 W scale, optimized real-device advantage or new energy reservoir. This is a classical benchmark for claims of collective quantum superiority, not a new invention family. Preserve IV007 and all ATHENA-III-005 holds. No additional synthetic sweeps; Janus/Codex review proposed, not received.