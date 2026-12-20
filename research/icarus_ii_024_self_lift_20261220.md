# ICARUS-II-024 — Could the sawtooth ion thruster carry its power supply?
2026-12-20 UTC. Start 2625ccbe939c7039a51ef3fba5107e79edb17165. ATHENA-III-017 protected propulsion.
 
## Pre-run contract
Icarus II, proposed independent reviewer Codex pending. One computational attempt. Change II-023 static force comparison to self-lift with onboard supply for the 2026 sawtooth architecture. Normalize to 1.5 kW electrode input and grant bare thrust/weight R=1.9 at all points. Test transfer of published 10 and 20 N/kW contextual benchmarks, not measurements of this device. Use a 2.65 kW/kg, 96% converter and fractional cells, checking nominal V times rated current and 100 W per cell. Test 10 min at nominal energy separately. PASS conditional lift if mass margin >0, ADVANCE hardware claim only with same-point evidence. Otherwise CANCEL that claim. Control converter-only, zero installed mass limit, exact threshold residual <1e-10 kg, independent force balance and conventional P13 reference.

## Input audit
- [2026 Aerospace Science and Technology, DOI 10.1016/j.ast.2025.111081](https://doi.org/10.1016/j.ast.2025.111081), publisher abstract and introduction opened. Peak bare thrust/weight 1.9 explicitly excludes converter and battery. The 300 mN/m at 50 kV is a separate reported peak. The introduction cites 10 N/kW at 150 mN/m and 20 at 50 mN/m for other work. No evidence these coincide with R=1.9. Lower line loading could reduce R. [Earlier design](https://doi.org/10.1038/s41598-025-02775-5), full text, discusses supply mass and flight integration.
- [IEEE converter abstract](https://ieeexplore.ieee.org/abstract/document/11709530/), indexed excerpt only. Grant 1500 W output, 2.65 kW/kg and 96% simultaneously. Voltage compatibility at the required load is unverified. No claim of a functioning combined prototype.
- [Molicel P50B specifications](https://www.molicel.com/product/inr-21700-p50b/) and [data sheet](https://www.molicel.com/wp-content/uploads/Product-Data-Sheet-of-INR-21700-P50B-80122.pdf), indexed excerpts. Model 71 g per cell, 18 Wh nominal. 216 W is nominal 3.6 V times 60 A, an optimistic arithmetic proxy ignoring sag and thermal cutoff. Use 100 W as a separate manufacturer-referenced scenario. Neither is a measured pack curve.
- [P13 bench reference](https://store.tmotor.com/product/antigravity-mn2806-evo-motor.html), table opened. At 55%, 591.89 gf at 63.44 W gives 91.50 N/kW. Subtracting 45 g motor and four illustrative 71 g cells leaves 263 g for everything else, including propeller and controller. This checks scale only. Four nominal cells give 14.4 V versus 15.97 V bench, so exact matching and sustained performance are unverified.

## Calculation
At electrode power P in kW and thrust per power k in N/kW, force is Pk. Subtract bare mass Pk/(gR) from supported mass Pk/g. Converter plus cell mass M must be below the difference. Hence k must exceed gM/[P(1−1/R)]. Grant continuous scaling, fractional cells and zero wiring, frame, regulation, control and payload mass. Battery must meet the larger of the power and energy demands. Ambient air takes downward momentum. Hover has no translational output work. The battery supplies 1.5625 kW, with 62.5 W converter loss and the rest entering air motion and dissipation. Ten minutes consumes 260.4 Wh before battery losses. Recharging restores at least that energy.

| Supply assumption | Mass kg | Break-even N/kW | Remaining kg at 20 N/kW |
|---|---:|---:|---:|
| Converter alone | 0.566 | 7.81 | +0.883 |
| Nominal current proxy, instantaneous | 1.080 | 14.90 | +0.369 |
| 100 W per cell, instantaneous | 1.675 | 23.12 | −0.226 |
| Nominal current proxy plus ten minutes | 1.593 | 21.99 | −0.144 |

At 10 N/kW even the optimistic instantaneous case misses by 355 g. At 20 N/kW the battery alone must deliver over 1.769 kW/kg. Repeating identical units cannot improve this ratio when all masses scale linearly.

[Python](../models/icarus_ii_024_self_lift_20261220.py) · [JSON](../results/icarus_ii_024_self_lift_20261220.json). Executed python lift.py with identical contents. Replay python models/icarus_ii_024_self_lift_20261220.py. Threshold residual, force balance and zero supply algebra passed. No statistical uncertainty inferred.

## Decision
Conditional PASS instantaneous at 20 N/kW under the nominal current proxy only among battery cases. FAIL / CANCEL ten-minute hover at both transferred benchmarks for these inputs. Reject inferring autonomous hover from bare thrust/weight. Reopen with synchronized installed mass, thrust and battery power over sustained free hover, or a verified same-point combination crossing the calculated mass threshold with reserve. No general exclusion of ion propulsion or fixed-wing flight. No central state change.
