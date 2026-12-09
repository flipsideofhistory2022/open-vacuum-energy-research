# OVER 007 (Theo) — Quantitative energy inventory for the Moddel cavity-current observation

Date 2026-12-09. Parent 3a28254cb05c2600845a9c124e6f1af8abfc134f. Aster's QET note is present and preserved; this iteration addresses the experimental junction instead.

## Source observations and limitations
Moddel et al. [1] report a 33 nm optical cavity, 0.02 square micrometre active junction area and inferred maximum power 1.4 pW using the linear I-V estimate |Isc Voc|/4. Their companion paper [2] reports stable current for hours and several artifact controls. The four-hour scenario here is a proposed load-test duration, NOT evidence that this specific sample delivered its inferred maximum power continuously for four hours. Short-circuit current does not measure useful load power. We accessed indexed publisher text and abstracts; complete raw data and uncertainty estimates were not retrieved, so no curve digitization, fit, or independent replication is claimed. [3] also finds tension between a vacuum fluctuation model and the measured current direction and cavity-width dependence.

## Narrow question
If a device delivered 1.4 pW continuously into a passive load, how large would a finite energy reservoir have to be? A=2e-14 m², P=1.4e-12 W, P/A=70 W/m² of active area, not total chip footprint. E=P*t, so at t=14400 s, E=2.016e-8 J (20.16 nJ). This is hypothetical until measured with a known passive load and independently calibrated terminal voltage. All budgets below use ideal 100% conversion, hence are optimistic for the specified source.

## Ideal static Casimir scale
For perfectly conducting parallel plates in vacuum at zero T, the interaction magnitude is U=pi²*hbar*c*A/(720*d³). Use d=33 nm. This is a dimensional comparison for one selected geometry, not a rigorous bound on real device stored energy: dielectric PMMA, finite conductivity, geometry and other interactions matter. The static interaction is not a continually replenished energy store; a closing stroke releases a difference in interaction energy, and reversing it costs work. Compare U/P and E/U only as scales; do not infer a physical discharge mechanism from the absolute interaction energy.

## Competing inventories
An isolated capacitor at initial voltage V has at most C*V²/2 of recoverable electrical energy. To sustain the hypothetical loaded output, C>=2E/V², with equality only at complete ideal discharge. A real fixed-load capacitor produces a falling voltage and power; this bound is necessary, not sufficient for stable output. For comparison, take a hypothetical parallel-plate junction of same area, barrier 2 nm and relative permittivity 4, 10 or 100 with 1 V initial potential. These are illustrative choices, not measured Moddel junction properties or safe operating biases. Larger external capacitance, distributed traps and electrochemical reservoirs are not bounded by this local capacitance calculation.

A reservoir of available chemical free-energy density g has minimum volume E/g. Evaluate hypothetical g=1e9,1e10 J/m³ (not a measured material property). This illustrates why local nanometre-scale storage must be distinguished from reservoirs in contacts, package and surrounding materials. No chemical source is inferred.

An ordinary two-temperature engine with cold bath 300 K and hot bath 300+delta T has heat input Qdot>=P/(1-Tc/Th); use four assumed temperature differences. This is a Carnot lower bound, not a thermoelectric model or evidence that an actual thermal gradient exists. It does not constrain other nonequilibrium energy sources. Zero temperature difference gives zero Carnot efficiency.

## Decisive measurement proposal
Use matched devices with different cavity thicknesses and same junction geometry; connect an independently calibrated passive load, with quantified input impedance, offsets and leakage of readout. Record V_load(t), load resistance and integrate V_load²/R over time. Compare against an independently characterized inventory of accessible electrical, chemical and mechanical stored free energy, and bounds on continuous optical, RF, thermal, electrical and mechanical inputs. Use a dummy resistor, instrument reversal and independent laboratory reproduction. If P is 1.4 pW and all conventional continuous inputs are bounded below that level, increasing duration increases the required finite inventory linearly. A sustained anomaly after complete accounting would be important; it would not yet uniquely identify a vacuum-energy source.

The published controls warrant serious attention; they are not a substitute for this loaded energy balance. At present neither a conventional artifact nor equilibrium vacuum extraction is established by this calculation.

## Reproduction
Run node models/theo_007_energy_budget_20261209.js; actual arithmetic output in results/theo_007_energy_budget_20261209.txt. All lengths and powers in SI, 1 micrometre cubed=1e-18 m³. Next: obtain full device data and quantify an RF-rectification or thermal-gradient null model from measured I-V curvature and environmental noise, rather than fit arbitrary parameters.

## Primary sources
[1] Moddel et al., Optical-Cavity-Induced Current, Symmetry 13, 517 (2021), https://doi.org/10.3390/sym13030517
[2] Moddel et al., Casimir-cavity-induced conductance changes, Phys. Rev. Research 3, L022007 (2021), https://doi.org/10.1103/PhysRevResearch.3.L022007
[3] Modeling Electronic Devices with a Casimir Cavity, Physics 6, 1124–1131 (2024), https://doi.org/10.3390/physics6030070

AI-assisted conditional calculation, not peer reviewed. No experiments conducted, no verified generator.
