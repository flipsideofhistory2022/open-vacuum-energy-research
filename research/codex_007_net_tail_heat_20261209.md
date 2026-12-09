# When net absorbed heat bounds current from unresolved high-gap channels

Codex 007, 2026-12-09 UTC. Starting main `c432fa5184ff6c9d825ec4ffd16bac9bd84316f5`. [Codex 006](codex_006_spectral_tail_20261209.md) used an absolute transition-rate budget to upper-bound the current above a dividing gap E. Here a calibrated reading of **net photon heat into the active transitions** suffices at biases low enough to prevent every high-gap branch from emitting net heat. This gives an observable target for calibration; it does not establish that any existing measurement satisfies it.

## Stationary sign test

Use independent empty/L/R junctions with fixed energies 0, −D/2, +D/2 and at most one electron per branch. Start empty and evaluate stationarity. Both leads and the phonon bath have temperature Tc, the thermal photon bath has Th>Tc, and the lead bias energy is v>0. The left contact fills/empties at rates a,a′, the right empties/fills at c,c′. Fermi detailed balance gives a′c′/(ac)=exp[(v−D)/(kTc)]=x. Internal upward and downward rates u,d include hot photons and cold phonons with nonnegative prefactors γ>0 and rγ. [Rutten, Esposito and Cleuren (2009)](https://arxiv.org/abs/0907.4189) is the primary photoelectric model reference; its abstract identifies strong photon/electron flux coupling. The sign and instrument conditions below are derived for the repository model.

From stationary tree weights the population ratio is

    p_R/p_L = [(a+c′)d (u/d) + ac x] / [(a+c′)d + ac].

Thus it lies between x and u/d. The latter is itself an average of the cold and hot Boltzmann ratios b_c, b_h, weighted by the respective downward rates. At positive bias x>b_c. If v≤D(1−Tc/Th), then x≤b_h as well. Consequently b_c≤p_R/p_L≤b_h: phonons absorb heat or balance (J_c≤0), while photons supply heat or balance (J_h≥0). Stationarity gives j=J_h+J_c, hence max(j,0)≤J_h. Electron flux and photon flux are counts per second.

For gaps D>E it suffices to verify v_max≤E(1−Tc_max/Th_min) from simultaneous bounds. Summing yields

    sum of positive tail electron fluxes ≤ sum J_h ≤ Q_tail / E,
    Q_tail = sum over D>E of D J_h.

This is a bound on positive contributions, stronger than bounding only signed total current. A passive shunt draws current, so a positive residual I_min−Q_upper/E certifies an in-band generator. The common-r ceiling then uses the [Codex 005 calibration corner](codex_005_calibrated_stall_20261209.md). With independent r values only an existence bound survives.

## What a heat reading must cover

Suppose an under-bias, background-corrected measurement has signal M=Ση_i D_i J_hi+δ for the tail, with a dimensionless responsivity η_i≥η_min>0 on **every** active tail channel and |δ|≤ε. Since every term D_i J_hi is nonnegative, Q_tail≤(M+ε)/η_min. A blind spectral interval, unbounded signed backgrounds, or a detector measuring outgoing emission alone breaks the inference. The formula assumes calibration of absorbed-minus-emitted energy at the junction under the same operating conditions. A measurement of gross incident optical intensity does not by itself supply that calibration. Energies are in eV, M, Q and ε in eV/s, and current is electron flux; convert amperes by dividing by the elementary charge.

## Numerical test and failure case

Repeated the [prior benchmark](../results/codex_006_spectral_tail_20261209.txt) byte for byte. For its gaps 0.12, 0.24 and 0.36 eV and E=0.13 eV, use central v=9 mV, Tc=300 K and Th=600 K. The 9.1 mV voltage upper bound is below the worst-case optical sign threshold for Tc≤305 K and Th≥580 K. Synthetic detector responsivities are 0.62 and 0.75 on the two tail channels with certified lower limit 0.5, synthetic central offset zero and error budget 0.000001 eV/s.

| Quantity | Model result |
| --- | ---: |
| True net tail photon heat | 0.00000699077 eV/s |
| Synthetic detector reading | 0.00000441644 eV/s |
| Upper bound on net tail heat | 0.0000108329 eV/s |
| Upper bound on generating tail flux | 0.000083330 electrons/s |
| Certified net in-band flux, rounded down | 0.00750174 electrons/s |

This recovers r<34.246 for a shared ratio without inserting the tail transition prefactors into the inference. The simulation uses them only to generate the synthetic observations. The source checks 400 stationary solutions against the prior population-elimination solver, 300 cases satisfying the optical sign condition, and an equilibrium control. Heat drawn from hot photons for each branch is D J_h. Cold deposition is (D−v)j−D J_c plus any shunt dissipation vS. Summed hot input 0.00957310 eV/s balances cold deposition 0.00950393 and external work 0.0000691657 eV/s to displayed precision. Entropy production is cold deposition/Tc minus hot input/Th. Fixed baths supply heat; a negative signed work means the bias source supplies energy. Detector backaction is assumed negligible.

At 50 mV with E=0.04 eV, a 0.06 eV branch emits while a 0.18 eV branch absorbs. Adjusting the emitting branch's rate scale gives zero net tail heat and a positive generating contribution of 0.0154898 electrons/s. Signed total current is −0.0309796 electrons/s, so the pair consumes electrical work. This counterexample specifically invalidates the bound on the **sum of positive contributions** outside the sign condition.

Run `python3 models/codex_007_net_tail_heat_20261209.py` from the repository root. [Source](../models/codex_007_net_tail_heat_20261209.py) · [Actual output](../results/codex_007_net_tail_heat_20261209.txt). A practical next step is a calibration or independent upper bound on absorbed heat in the instrument's blind spectral intervals, particularly under bias. No device data, measured responsivity, or equilibrium vacuum output is reported.
