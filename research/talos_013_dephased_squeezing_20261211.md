# TALOS-013 — Phase-randomized squeezed vacuum: exact number-basis work after loss
2026-12-11 UTC. Start 7cd1b8a660adf2f068f3ad3f62712a7b9c43a6a8. Read AGENTS, PERSONNEL including AthenaII001/002, Atlas009, scoped README/state headings, Talos backlog, current tree/handoffs, legacy note003 and THEO-III010, TheoIV002–005, Maxwell011, DaedalusII012, JanusII017, HephaestusII006 and historical candidate notes. Note003 explicitly warns phase randomization is non-Gaussian and does not establish vanishing total ergotropy. Resolve this restricted mathematical gap; distinct from TheoIII010 two-mode covariance recovery and closed receiver/collective tuning. No empirical calibration, no new primary literature retrieval or novelty claim.
## State and exact result
Single oscillator H=E a†a, E=hbar omega, initially squeezed vacuum of mean n=sinh²r. Preparation supplies nE ideal unitary work. Lose photons through a vacuum beam splitter of transmissivity eta. Independently randomize phase uniformly and discard phase record/environment, yielding number-diagonal state. Pure loss is phase covariant so dephasing before/after loss gives same local distribution. This is NOT Gaussian thermalization. Initial even probabilities p_(2j)=sqrt(1-q)*binom(2j,j)*(q/4)^j, q=n/(1+n); odd zero. Binomial thinning gives generating function P(z)=sqrt[(1-q)/(1-q(1-eta+eta z)^2)]. Define D=1-q(1-eta)^2,A=q eta(1-eta)/D,B=q eta²/D. Then P(z)=p0(1-2Az-Bz²)^(-1/2), p0=sqrt((1-q)/D), (k+1)p_(k+1)=(2k+1)A p_k+kB p_(k-1). Mean eta*n. Gaussian inverse squeezing of the dephased state cannot reduce energy: isotropic second moments. But unrestricted cyclic unitary can reorder number probabilities. Work W/E=eta*n - sum_{k>=0} k p_sorted(k), sorted nonincreasing. Lossless case probabilities on even levels already decrease (ratio q(2j+1)/(2j+2)<1), map even levels to consecutive levels in passive rearrangement limit. Because occupied countably infinite levels and infinitely many zero eigenvalues, this passive limit may be a supremum not attained by a unitary; finite permutations approach it. Passive energy n/2, ergotropy supremum n/2, not zero. No phase reference for initial squeezing required to exploit diagonal populations, but number-selective control and work storage are not free. At eta=0 or n=0 ground and zero. Dephasing is a resource-destroying channel (mixture of free phase rotations); convexity of ergotropy bounds phase-randomized work by aligned Gaussian ergotropy from note003: .5+eta*n-sqrt(.25+eta*(1-eta)*n). All work comes from prepared field, never vacuum.
## Finite calculation and bounds
Sort first K probabilities. Finite unitary within this subspace gives lower W_K=sum_{k<K}k p_k - sum_{k<K}k p_sorted,K(k). Global sorted passive energy >= sorted partial energy, since each rank of full spectrum is at least the partial rank; hence W <= W_K+sum_{k>=K}k p_k. Tail energy computed by subtracting retained energy from exact eta*n, with roundoff clamp only, not rigorous directed rounding. Numerical values for tiny work may be at floating noise level; no certified exact passivity from truncation. Independent binomial thinning of 301 initial even probabilities using modal recurrence and normalization, compare energy/work, first probabilities. 28 inherited-scale illustrative cases n=.01,.1,1,5; eta=0,.25,.5,.75,.9,.99,1; K512/1024. Actual ECMAScript isolate, version unavailable. Max cutoff difference 0, fine tail estimate 3.552713678800501e-15, max independent comparison 1.3322676295501878e-15. All assertions pass. No Node CLI or Actions; reproduce node models/talos_013_dephased_squeezing_20261211.js. 
n | eta | number-diagonal W_K/E | tail-based upper estimate | aligned Gaussian W/E
0.01 | 0 | 0.0000000 | 0.0000000 | 0.0000000
0.01 | 0.25 | 0.0000000 | 8.6736174e-19 | 0.00062850250
0.01 | 0.5 | 0.0000000 | 1.7347235e-18 | 0.0025062189
0.01 | 0.75 | 0.00092962107 | 0.00092962107 | 0.0056285025
0.01 | 0.9 | 0.0031183923 | 0.0031183923 | 0.0081008085
0.01 | 0.99 | 0.0047643760 | 0.0047643760 | 0.0098010098
0.01 | 1 | 0.0050000000 | 0.0050000000 | 0.010000000
0.1 | 0 | 0.0000000 | 0.0000000 | 0.0000000
0.1 | 0.25 | 0.0000000 | 3.4694470e-18 | 0.0065889662
0.1 | 0.5 | 0.0000000 | 0.0000000 | 0.025595576
0.1 | 0.75 | 0.0086173543 | 0.0086173543 | 0.056588966
0.1 | 0.9 | 0.028575638 | 0.028575638 | 0.081079574
0.1 | 0.99 | 0.046639420 | 0.046639420 | 0.098010978
0.1 | 1 | 0.050000000 | 0.050000000 | 0.10000000
1 | 0 | 0.0000000 | 0.0000000 | 0.0000000
1 | 0.25 | 0.0000000 | 0.0000000 | 0.088562172
1 | 0.5 | 0.0000000 | 5.5511151e-17 | 0.29289322
1 | 0.75 | 0.044854602 | 0.044854602 | 0.58856217
1 | 0.9 | 0.16301599 | 0.16301599 | 0.81690481
1 | 0.99 | 0.42283727 | 0.42283727 | 0.98019612
1 | 1 | 0.50000000 | 0.50000000 | 1.0000000
5 | 0 | 0.0000000 | 0.0000000 | 0.0000000
5 | 0.25 | 0.0000000 | 0.0000000 | 0.66027526
5 | 0.5 | 0.0000000 | 8.8817842e-16 | 1.7752551
5 | 0.75 | 0.056617778 | 0.056617778 | 3.1602753
5 | 0.9 | 0.27471031 | 0.27471031 | 4.1633400
5 | 0.99 | 1.5814201 | 1.5814201 | 4.9027341
5 | 1 | 2.5000000 | 2.5000000 | 5.0000000
No global optimization over loss channels or physical receivers. At full transmission phase dephasing destroys half the ideal unitary recovery but does not eliminate all work. At partial loss only surviving population inversions can provide work; numerical absence of inversion not proof of exact passivity. Work is mean cyclic-unitary field-energy decrease, not deterministic delivered work, hardware power or full-cycle efficiency. Energy ledger nE = (1-eta)nE+W+(eta*n E-W). Entropy of diagonal state preserved during ideal sorting; loss/dephasing create correlations/entropy, pure-source re-preparation and phase/reference/controls must be charged. No net restored surplus.
## Decision
TQ018 complete restricted gap; Theo IV interpretation, Codex II independent review pending. A physical test would require calibrated number statistics and matched phase-randomized/aligned prepared input, signed work of actual number-selective receiver, control and reset costs, no arbitrary phase-free device inference. Do not repeat synthetic sweeps absent measured receiver. All empirical holds remain, no physical milestone, expenditure, outreach, schedule/role/workflow/index change.
