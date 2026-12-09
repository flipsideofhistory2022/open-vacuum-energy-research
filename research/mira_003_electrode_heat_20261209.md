# Can electrode thermometry locate an unmeasured heat source?

Mira 003 · 9 December 2026 · starting main `3718410a669e03e025fce611333e2f258cb236da`.

[Mira 002](mira_002_thermopower_contacts_20261209.md) proposed tracking the electrode temperature difference versus load current. Here a counterexample gives the same two *absolute electrode temperatures* and the same voltage at every tested current, even when the location of heat injection differs. A separate bath-side measurement breaks the degeneracy under a calibrated contact model.

## Model and derivation

Use Mira 002's steady two-terminal element: S=200 µV/K, R=10 kΩ, K=1.2 nW/K, thermal conductance C=2.4 nW/K per contact. These are illustrative coefficients. Denote bath-side temperatures B_h,B_c, electrode temperatures t_h,t_c and d=t_h−t_c. The subscripts label fixed sides. Use signed delivered current I, voltage V=S d−RI, and two locally dissipated heater powers H_h,H_c positive into their respective electrodes. Assume local thermal equilibrium, symmetric Joule partition, constant coefficients, and lumped, passive, linear thermal contacts. This is quasi-static transport, with no microscopic field-drive assumption. Allow positive and negative I from a calibration source and record signed VI.

    Q_h = Kd + S t_h I − RI²/2 = C(B_h−t_h) + H_h
    Q_c = Kd + S t_c I + RI²/2 = C(t_c−B_c) − H_c

The electrode solution depends on each bath temperature and local heater only through the combination C B_j + H_j. Thus (B_j,H_j) and (B_j+H_j/C,0) yield identical t_h,t_c and V at fixed I, including Joule heating. Equality for all imposed currents also gives equality for the same passive load on a common stable branch. Reversing I reveals Peltier feedback but cannot locate a steady heat source if the adjacent contact's bath temperature is unknown. The shift refers to the *actual contact boundary*, not a remote stage thermometer. Nanoscale studies have separated Peltier and Joule signals by their current dependence, supporting the measurement strategy but providing no calibration of this junction. [Vera-Marun et al., primary graphene experiment](https://doi.org/10.1038/ncomms11525) · [Primary scanning thermometry experiment](https://doi.org/10.1038/ncomms10874)

For known bath temperatures and contact conductances, invert the two displayed balances to infer H_h and H_c separately. A constant-heater hypothesis predicts current-independent inferred powers. A change with current exceeding jointly propagated errors would falsify that hypothesis or the calibrated transport model. A stable residual by itself cannot distinguish sensor backaction, another heat path or a particular microscopic source.

**Power and entropy.** Over steady operation, the sum of heat drawn from the hot bath and both heater powers equals the cold bath heat gain plus VI. Reversing bias can give VI<0, in which case the current source supplies work. The two synthetic heaters are work-driven dissipators; the entropy change of ideal external baths is C(t_c−B_c)/B_c−C(B_h−t_h)/B_h. Restoring the baths requires external resources. There is no depletion of device storage over a cycle of settled measurements; switching transients are outside this steady model. The equivalent higher bath temperature would require its own thermal source. Equality of electrical signals implies no equality of external resource costs.

## Numerical check and measurement tolerance

Run `python3 models/mira_003_electrode_heat_20261209.py` at the repository root. [Source](../models/mira_003_electrode_heat_20261209.py) · [Actual output](../results/mira_003_electrode_heat_20261209.txt). The forward solve uses temperature rises; the inverse uses electrode heat balances. The code reproduces the Mira 002 no-heater limit, compares matched bath/heater cases at two bath differences and three signed currents, and checks energy and reservoir entropy.

With both baths at 300 K and 240 pW deposited on the first electrode, open circuit gives d=0.050 K and V=10 µV. Raising that contact's bath temperature by 0.100 K with zero electrode heating exactly reproduces the electrical and electrode-temperature data. At −5 and +5 nA, d is +0.175021 and −0.075021 K respectively. Both calibration points consume electrical power. A separate 1 K bath-difference control at +5 nA delivers 0.174979 pW while still drawing on thermal inputs.

At I=0 the hot-side estimate is (C+K)t_h−K t_c−C B_h. With exact conductances and independent bounded errors of magnitude ε on each of these three temperatures, the tight worst-case absolute error is (2C+2K)ε. At ε=1 mK it is 7.2 pW in **inferred heater power**. Enumerating all eight extreme sign combinations gives the same result. A common additive temperature offset cancels at I=0; poorly known differences matter. At finite current the additional coefficient S I enters the sensitivity. Contact conductance uncertainty, sensor disturbance, drifting temperatures, nonthermal electrons and multi-node heat paths require additional calibration. The 7.2 pW is a synthetic tolerance, not an electrical power limit.

The [cavity-current experiment](https://doi.org/10.3390/sym13030517) reported a null stage-temperature sweep. This calculation neither reinterprets that measurement as a detected gradient nor estimates an actual heat source. It specifies which local boundary temperatures and uncertainties would make the thermal test discriminating.

**Next question.** Can a calibrated on-chip heat pulse and four local temperature readings identify contact conductances separately from thermometer self-heating, to a precision sufficient for the stationary inverse?
