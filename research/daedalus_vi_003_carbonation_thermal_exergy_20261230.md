# DAEDALUS-VI-003 — Steel-slag mineral carbonation: measured heat, bounded work

Date: 2026-12-30. Stage01 bounded evidence-first intake, one resource; owner Daedalus VI. Prior checkpoint VI-002 and Prometheus IV-002 retained. Read baseline main d8e7fad4aebfccaab463a13f1653de0acacadfd8; publication base 8829aa5a3948baceb2c63a5ff4135e78cffca9bd. Hildur's GO following the explicit request to take over one search is interpreted narrowly as this single intake, not a permanent reassignment. No external communication, purchases, hardware or expanded programme authorization.

## 1. Scope and novelty check

Resource: chemical heat generated during CO2 mineral carbonation of waste steel slag, potentially coupled to useful work during an otherwise required carbon mineralization process. Prospective mechanism: staged capture of heat into a genuinely colder independent sink; no assumption that the resulting engine itself is novel. Distinguish D-F08 residual CO2 mixing, D-F11 hydration/redox and D-F21 crystallization pressure in the Daedalus III family register. Generic heat recovery overlaps prior mechanisms; repository path/index and carbonation commit keyword checks did not locate a prior directly matching intake, but do not establish exhaustive novelty. No reopening of prior negative results.

## 2. Primary observed evidence

* 2023 Journal of Materials Research and Technology, DOI [10.1016/j.jmrt.2023.05.148](https://doi.org/10.1016/j.jmrt.2023.05.148), [publisher](https://www.sciencedirect.com/science/article/pii/S2238785423011146), sections 2.3 and 3.1, Fig. 6: isothermal calorimetry at 20 °C, wet steel slag powder water/slag ratio 0.1, 10 mL/min CO2 flow preheated to 20 °C. Reported heat-flow peak 125.0 mW/g at 5 min; accumulated heat 76.8 J/g plateau about 25 min. Values are reported calorimeter-normalized quantities, not electrical output or continuous commercial output; use kg on the same reported normalization basis without assuming wet/dry equivalence. Separate suspension pH experiment (water/slag 20, 50 mL/min) and compact curing tests are not joined to these measurements.
* Conventional process comparator: Quaghebeur et al., 2015, [10.3389/fenrg.2015.00052](https://doi.org/10.3389/fenrg.2015.00052), [publisher](https://www.frontiersin.org/journals/energy-research/articles/10.3389/fenrg.2015.00052/full). Semi-industrial carbonation construction products using pretreatment, shaping and autoclave carbonation; reported uptake 100–150 g CO2/kg slag. Different feed, specimen and installation; this uptake must not be combined with the 2023 calorimeter heat as though jointly measured. Compare to conventional optimized heat/direct-use or conventional heat-engine recovery while delivering equivalent carbonation/capture and product service. No matched measured net electrical benchmark or measured residual.
* Evidence access: publisher text and reported values, not downloaded raw calorimeter bytes, digitized curve, author-provided data, own experiment, or matched load measurements. Independent review pending.

## 3. Decisive scoped upper bound

For heat q = 76,800 J/kg released at Th = 293.15 K, a cyclic heat-only converter rejecting to a reservoir Tc has reversible maximum e = q max(0, 1 − Tc/Th), restricting useful heat-engine operation to Tc < Th. Mean measured heat over approximately 1500 s = 51.2 W/kg, not the reported peak 125 W/kg. At equal 20 °C reservoirs heat-only useful work is zero. A passive thermal sink at lower temperature is assumed for illustration, not established at a site. No heat-to-electric conversion loss, transfer gradient, cold sink cost, downtime or feed/handling losses included. This is an optimistic conditional bound, not a feasibility design.

Define D delivered electrical load, S self-powered electrical auxiliaries, E externally powered electrical auxiliaries, L other electrical bus loss; gross bus Gb = D + S + L, A = S + E. Target D = 100 W, A = 1 W; two endpoints S,E = (0,1) and (1,0) with L = 0. Net external delivery D−E = 99 or 100 W respectively. Under repeated fresh reaction with identical calorimetry yield, ideal throughput = 3600 Gb/e and active batch-equivalent mass = 1500 Gb/e. Both are conditional minima, not measured physical rates.

| Assumed cold sink °C | Reversible efficiency | Useful work J/kg max | Minimum kg/h at Gb=100 / 101 W |
|---:|---:|---:|---:|
|20|0%|0|no finite throughput|
|19|0.3411%|261.982|1374.141 / 1387.882|
|15|1.7056%|1309.910|274.828 / 277.576|
|10|3.4112%|2619.819|137.414 / 138.788|
|0|6.8224%|5239.638|68.707 / 69.394|

At 0 °C a perfect engine needs 28.63 / 28.91 kg active batch-equivalent inventory (25 min), with perfect turnover. Even this requires a real independently available sink, transport of fresh reactive feed and matched carbonation duty. Actual heat exchanger, finite gradients and converter losses worsen it. This bound addresses only the observed isothermal heat outlet; it does not bound an altered adiabatic reactor temperature, other process streams, or a direct chemical-to-electrical pathway. The latter needs independently measured reaction Gibbs energy, actual species, loaded charge transfer, and consumables/restoration ledger; heat or separate pH values alone cannot establish it.

## 4. Candidate gate and matched boundary

A resource exists in the limited thermal sense; no demonstrated differentiated coupling or advantage over optimized conventional recovery, and no verified continuous site resource. For valid comparison match pretreated slag and CO2 feed, carbonation throughput and uptake, product quality, waste treatment duty, CO2 capture/conditioning/compression, gas and liquid pumping, handling, heat exchanger, sink provision and opportunity cost, startup, inventories, storage and restart. Include upstream activities induced by the generator; fresh slag and CO2 are consumed external resources, not free reset. Do not double count recovered heat and electricity or ignore cold sink depletion. Where direct heat use displaces conventional purchased heat, do not mislabel it as generator output. Real comparisons require same-site service-matched time series and measured loaded electrical power plus all auxiliaries.

## 5. Disposition

* PASS_SCOPED: observed reaction heat and conditional reversible thermal arithmetic; not an experimentally demonstrated converter.
* FAIL_SCOPED: equal-temperature heat-only generator route under observed heat boundary.
* HOLD: externally determined physical quantities (site feed/heat/cold sink/auxiliaries, conventional matched electrical recovery and measured residual); not a routine portfolio HOLD.
* CANCEL routine Stage01 search at one of one; NO_ELIGIBLE candidate for promotion. No claim of universal impossibility, no TGT-100 qualification, no vacuum energy extraction claim and no new conventional-performance advantage.
* Reopen only on a concrete mathematical defect or actual same-installation joined fresh feed rate, CO2 uptake and product duty, temperature-resolved heat and sink availability, loaded electricity, all auxiliary/cold provision costs and optimized matched reference demonstrating a residual, plus a genuinely distinct coupling. No further routine sweep or replacement authorization. Proposed independent reviewer Janus: 0/1 verification; referral recorded only, no inference of receipt.
* Reproducibility: functions-execution V8 ran the identical analyze() function for 41 assertions; JSON is actual returned data. Node CLI/CI and independent reproduction not executed. Source and results below.

- [Model](../models/daedalus_vi_003_carbonation_thermal_exergy_20261230.cjs)
- [Results](../results/daedalus_vi_003_carbonation_thermal_exergy_20261230.json)
- [Handoff](handoffs/20261230-daedalus-vi-003-carbonation-thermal-exergy.md)
