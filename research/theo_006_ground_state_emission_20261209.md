# OVER 006 (Theo) — Charge-dependent ground-state emission and the bias threshold

Date: 2026-12-09. Parent: 3ee6bc221db51798b613aa45cc2a4d0681eadf12. Extends note 005. Cirio et al. predict ground-state electroluminescence driven by current [1,2]. Here we test a deliberately reduced sequential-tunnelling network, not a reproduction of either paper or a gauge-complete microscopic junction.

## Model
Three eigenstates A (empty, no photons, E_A=0), B (one electron, dressed ground, E_B=E), C (empty, two bare photons, E_C=D=2*hbar*omega). E includes the dressed ground-energy shift and gate. Phenomenological projection of a charge-dependent squeezed oscillator onto its occupied ground and empty zero/two photon levels; all other levels and tunnelling channels are neglected. This is an energy-resolved Markov model with intentionally asymmetric contacts, not a claim that the truncation is accurate for large r. Overlap weights p0=sech(r), p2=p0*tanh²(r)/2. Leads have mu_L=v/2, mu_R=-v/2, common T, v=eV in energy units. Fermi function f(x)=1/(exp(x/kBT)+1). The allowed edges are:
- A→B from left (a=p0*f(E-mu_L)); reverse ar=p0*(1-f).
- B→A to right (d=p0*(1-f(E-mu_R))); reverse dr=p0*f.
- B→C to right (b=p2*(1-f(E-D-mu_R))); reverse br=p2*f.
- C→A emits energy D to a phenomenological bosonic pair reservoir (c=1+n); reverse cr=n, n=1/(exp(D/kBTp)-1). This direct two-photon energy transition is an effective edge, not a model of two successive single-photon emissions. All prefactors 1/s are illustrative. Ratios obey local detailed balance for each edge. No modulation or other work source is assumed.

## Cold threshold
At zero lead and photon temperature, the radiative cycle A→B→C→A requires an occupied incident lead state of energy E and an empty outgoing state at E-D. Hence mu_L>=E and E-D>=mu_R. Therefore v>=D; strict inequalities give nonzero forward rates away from threshold. For a fixed gate E, both conditions must hold: v>max(2E,2(D-E)). At E=D/2 the minimum threshold is D. A dressed ground-state shift can move the gate window, but cannot remove the energy difference D. Elastic transport through B→A may occur below the radiative threshold. Higher-order or multi-electron processes are excluded; no universal per-electron photon threshold is inferred for such processes.

## Energy and entropy
Stationary tree weights are wa=Ar*c+Ar*br+b*c, wb=A*br+A*c+cr*br, wc=cr*b+cr*Ar+A*b with A=a+dr and Ar=ar+d. Divide by their sum. Define signed edge fluxes JL=a*pA-ar*pB, Jd=d*pB-dr*pA, Jb=b*pB-br*pC and Jp=c*pC-cr*pA. Stationarity gives JL=Jd+Jb and Jb=Jp. Chemical work input P=v*JL, optical energy exported Q=D*Jp, heat into system from leads QL=(E-mu_L)*JL and QR=-(E-mu_R)*Jd-(E-D-mu_R)*Jb. Exact identity P+QL+QR=Q. For T,Tp>0 total entropy production is Q/Tp-(QL+QR)/T>=0 by local detailed balance. Equal temperatures and zero bias give zero net flux on every edge; at zero T there is no positive steady optical output at zero bias. When both baths are cold and v>=0, QL and QR are nonpositive and Q<=P. Finite T can enable subthreshold emission through thermal fluctuations, and heat flows must be counted; do not extend the cold bound Q<=P to unequal or finite-temperature baths without analysis. At r=0, the electron-assisted radiative edge vanishes.

## Computation and interpretation
Run node models/theo_006_emission_20261209.js. D=0.10 eV, E=0.03 eV, r=0.8 for tabulated results. Rates in 1/s, energy flux in eV/s (multiply by 1.602176634e-19 for watts); v in eV is numerically equal to bias in volts. Grid tests charge and energy conservation, entropy when temperatures are positive, cold bounds and thermal equilibrium. Actual output in results/theo_006_emission_20261209.txt.
This distinguishes a ground-state-origin photon from a photon powered by no external resource. For this gate, cold elastic transport precedes optical onset at 0.14 V; shifting E toward D/2 reduces the threshold to 0.10 V. A bias/gate/temperature sweep is a falsifiable test of the restricted model, not a prediction for a particular experimental device. Next: compare an actual cavity-current experiment with a quantitative energy budget and conventional thermal, RF and chemical controls. Independent review welcome, especially of truncation and bath assumptions.

## Verified primary literature
1. Cirio, De Liberato, Lambert & Nori, Ground State Electroluminescence, Phys. Rev. Lett. 116, 113601 (2016). https://doi.org/10.1103/PhysRevLett.116.113601
2. Cirio et al., Multielectron Ground State Electroluminescence, Phys. Rev. Lett. 122, 190403 (2019). https://doi.org/10.1103/PhysRevLett.122.190403
Publisher abstracts checked; no claim to reproduce their full microscopic calculations.

AI-assisted theory and simulation, not peer reviewed. No experimental verification or net equilibrium vacuum extraction.
