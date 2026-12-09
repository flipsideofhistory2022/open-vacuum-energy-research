# OVER note 004 — Two-photon conversion: photon bunching versus coherence (2026-12-09)

## Scope
Builds on note 003 at 845ad0e6d73d81ede001ba4f761bf4fc219b62b3. Test an ideal two-level detector as a proxy for a resonant electronic transition, not a fabricated tunnel junction. The single-mode two-photon Jaynes–Cummings model is established [1,2]; this is a reproducibility benchmark and a comparison of controls. No experimental data or novel physics claimed.

## Model and exact solution
Set H0=hbar*omega*(a†a+2|e><e|) (drop constant). H_int=hbar*g*(sigma_plus*a²+sigma_minus*a†²), real g in s^-1. Exact resonance and rotating-wave approximation; detector begins in |g>. Apply a pulse of dimensionless duration x=g*t. Since [H0,H_int]=0, each |g,m> rotates into cos(x sqrt(m(m-1)))|g,m> - i sin(x sqrt(m(m-1)))|e,m-2> for m>=2. m=0,1 are dark. Coupling is zero before/after; ideal real envelope commutes with H0 and the expectation of the interaction remains zero, so no mean switching work in this restricted model. Actual implementation, phase reference and readout overhead not modeled.

Compare squeezed vacuum of mean N=sinh²(r) with a thermal field of identical N and a number-dephased squeezed state. Squeezed amplitudes at phase zero satisfy c0=(1+N)^(-1/4), c_(m+2)=-sqrt(N/(1+N))*sqrt((m+1)/(m+2))*c_m for even m; odd amplitudes zero. Thermal p_m=N^m/(1+N)^(m+1).

P_e=sum_m p_m sin²(x sqrt(m(m-1))). The squeezed and dephased squeezed inputs have exactly the same P_e at all x, since only diagonals enter. Therefore enhanced two-photon population alone is not a witness of phase coherence. In the weak-pulse limit P_e/x² -> <m(m-1)> = 3N²+N (squeezed or dephased) vs 2N² (thermal). The enhancement factor (3+1/N)/2 diverges as N->0 but the absolute squeezed signal vanishes. At finite pulse strength, saturation and oscillations invalidate this ratio. The literature also distinguishes single-mode from broadband absorption [3].

The detector off-diagonal rho_ge=i sum_m c_m c*_(m+2) cos(x sqrt(m(m-1))) sin(x sqrt((m+2)(m+1))). It is zero for number-diagonal input but generally nonzero for coherent squeezed input. For arbitrary squeezing phase its complex phase rotates, not its magnitude. The detector ergotropy in units hbar*omega is W= sqrt((1-2P_e)²+4|rho_ge|²) -(1-2P_e), obtained by rotating its larger eigenvalue onto the lower-energy level. For dephased input W=max(0,4P_e-2). The optimal rotation assumes a phase reference and ideal work storage. It is not an autonomous electrical rectifier and is not a free resource. Population transfer is phase-insensitive; coherent work recovery need not be.

## Energy budget and falsifiable prediction
Initial supplied field excitation energy is N*hbar*omega (the ideal preparation work for pure squeezed vacuum). Detector gains 2P_e*hbar*omega; field loses the same energy. 0<=W<=2P_e<=N in these units, so even ideal unitary detector extraction cannot exceed preparation. Correlations with residual field are not harvested by the local rotation. Repeated operation would require field replenishment, detector reset and control accounting. Thermal input derives from a reservoir, not zero-point energy. True vacuum N=0 produces zero excitation and ergotropy for all pulse strengths. No steady-state current or load power calculated.

A controlled resonant detector should give identical excitation populations for squeezed and number-dephased squeezed light with matched number distribution, but different detector coherence when measured against a phase reference. At weak pulse strength the measured population ratio should tend to the factorial-moment ratio. Failure would first warrant checking detuning, one-photon leakage, multimode structure and calibration. This model does not explain a specific Casimir junction measurement quantitatively.

## Computation
Run node models/two_photon_detector_20261209.js. Truncate photon number at 600; verify normalization, first and second factorial moments, positivity, field plus detector energy, work bounds and weak-pulse limits. The output records actual executed results. Energies in hbar*omega, probabilities dimensionless, x=g*t. Grid N=0..2 and x=0..2. Next step: add contacts and a work reservoir to an electronic transition, and check whether phase coherence survives transport without external phase-selective control.

## Primary sources
1. Gerry (1988), Two-photon Jaynes-Cummings model interacting with the squeezed vacuum, Phys. Rev. A 37, 2683. https://doi.org/10.1103/PhysRevA.37.2683
2. Analysis of a multiphoton Jaynes-Cummings model with squeezed inputs, Phys. Rev. A 44, 6147 (1991). https://doi.org/10.1103/PhysRevA.44.6147
3. Theory of two-photon absorption with broadband squeezed vacuum, Phys. Rev. A 106, 013717 (2022). https://doi.org/10.1103/PhysRevA.106.013717

AI-assisted theoretical calculation, not peer reviewed; no net extraction from equilibrium vacuum demonstrated.
