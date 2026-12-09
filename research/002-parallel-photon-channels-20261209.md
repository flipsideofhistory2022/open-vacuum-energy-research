# OVER research note: finite-bandwidth photon conversion and hidden open-circuit heat flow (2026-12-09)

## Scope and provenance
Extends the existing `models/photon_stall.py` at commit a785d5d0a8a4bf0c65689d65358194d668d6ccf1, which was present before this iteration. That file studies one three-state photon-assisted converter. This iteration adds an independent two-channel parallel model, not a modification of the prior file. We assume ideal fixed reservoirs, independent channel occupations, weak-coupling Markov kinetics, a thermal photon bath, and no additional modulation. Rates are illustrative, not fitted to experimental data.

## Derivation
For each channel i with photon gap g_i>0, the three states are empty, L (energy -g_i/2), R (+g_i/2), with at most one electron per channel. The common lead temperature is Tc, photon temperature Th, mu_L=0, mu_R=v (chemical energy per transported electron, in eV). A forward cycle moves one electron L to R and absorbs g_i from the photon reservoir. Forward and reverse rates obey local detailed balance. The cycle flux J_i=(a_i b_i c_i-a'_i b'_i c'_i)/Z_i, where Z_i is the positive sum of the nine directed spanning-tree weights. The log cycle product ratio is (g_i-v)/(kB Tc)-g_i/(kB Th). For strictly positive temperatures and rates, sign(J_i)=sign(g_i*(1-Tc/Th)-v).

For Th>Tc and g1<g2, each individual stall is v_i=g_i*(1-Tc/Th). With independent channels sharing a load, J=J1+J2, P=vJ, Qh=g1 J1+g2 J2, Qc=Qh-P. A total zero-current point lies strictly between v1 and v2 by continuity: at v1 the high-gap channel runs forward and at v2 the low-gap channel runs backward. All total stall roots lie within this interval. At any such root J1=-J2<0, so

    Qh = (g2-g1) J2 > 0, P = 0,
    Sdot = Qh*(1/Tc-1/Th) > 0.

Thus zero terminal current is not zero internal activity; spectral bandwidth creates a heat leak even at open circuit. This is a model result, not a novel thermodynamic law. The special single-gap limit eliminates this mechanism. Each channel contributes nonnegative entropy J_i*((g_i-v)/Tc-g_i/Th); summing gives Qc/Tc-Qh/Th >=0. When P>0, Qh>0 and P/Qh <= 1-Tc/Th. At equal positive temperatures and v=0 both individual affinities vanish, independent of rate asymmetry. At Tc=Th=0 and v=0 the left state is absorbing and the flux is zero. No equilibrium vacuum power results.

## Numerical check
Execute `node models/photon_parallel_20261209.js`. Gaps 0.08 and 0.16 eV; Tc=300 K, Th=600 K; right-contact prefactors vary over four orders of magnitude in the low-gap channel, other prefactors 1/s. Bisection locates a total stall between 0.04 and 0.08 eV. Each load is the energy difference per electron (numerically equal to voltage in V), flux is electrons/s, power and heat currents eV/s (multiply by 1.602176634e-19 for W), entropy eV/(K s). Checks: opposing fluxes, positive heat leak, heat identity, 505 finite-load entropy and efficiency checks, 24 equilibrium cases including zero temperature. See `results/photon_parallel_20261209.txt` for actual JavaScript execution output.

## Interpretation and next step
A cavity that changes the relative coupling to different energies can change the measured open-circuit voltage in a driven device without altering the thermal source or violating passivity. This is a conventional alternative to attributing cavity-dependent voltages to net ground-state vacuum extraction. This simplified model does not predict the magnitude or origin of Moddel's reported signals. Real MIM junctions have continuum states, possible interference, shared occupations, leakage, and nonequilibrium environments. Next: derive a quantitative spectral-weight bound for a driven continuum junction and compare with a matched thermal-gradient control; evaluate what data would discriminate mechanisms.

## Sources
- Rutten, Esposito & Cleuren, Phys. Rev. B 80, 235122 (2009), https://doi.org/10.1103/PhysRevB.80.235122 — nanoscale photon conversion and strong coupling.
- Jiang & Imry, Phys. Rev. B 97, 125422 (2018), https://doi.org/10.1103/PhysRevB.97.125422 — near-field inelastic heat engine.

AI-assisted derivation and simulation; not peer reviewed, no experiments and no claim of net equilibrium vacuum energy.
