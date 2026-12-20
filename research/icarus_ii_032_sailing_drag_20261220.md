# ICARUS-II-032 — How much speed does a sailing generator trade for 100 W?
2026-12-20 UTC. Start 5dfcd880fbb136e0d2adb9d69b4afdb526dbc40f. Protected propulsion under ATHENA-III-017.

## Pre-run contract
Icarus II, proposed independent reviewer Codex pending. One protected computation. Distinct from II-014 seawater induction and II-029 thermal profiling. Test if 100 W electrical plus 1 W assumed auxiliary load is compatible with retaining 90% of unladen sailing speed. Use Yolhamid Eqs. 1–7 at beam reach with main+jib and all-area sensitivity. Solve loaded equilibrium exactly by bisection, optimize induction with and without speed constraint against fixed a=1/3 and unloaded controls. Assume 75% electrical conversion, also test 100%. Compare observed 63 W mechanical separately. Require force and power closure within 1e−6 SI and optimum agreement with grid within 0.01 W. PASS conditional only if net ≥100 W. No promotion without measured delivery.

## Sources and evidence boundary
- [Yolhamid et al., full paper](https://www.toms.com.hr/index.php/toms/article/download/441/356), Table 1, Eqs. 1–7 and Figs. 4–5,14. The 5.51 m platform uses a 240 mm turbine. Its approximately 500 W design estimate near 10 knots of wind occurs in the calculation section. Eq. 5 is mechanical rotor power. The selected river averages cover 2.5–5 m/s wind and the regression uses speed over ground. Neither the design estimate nor voltage alone establishes loaded DC output.
- [Ocean Engineering experimental validation](https://www.sciencedirect.com/science/article/abs/pii/S0029801821011872), publisher conclusion opened. Authors report **63 W mechanical** at 2.79 m/s wind and 85.3 degrees. At 75% conversion and 1 W auxiliary draw this would yield 46.25 W. Even ideal conversion before auxiliary draw cannot make 100 W from 63 W. No independent replication or concurrent speed penalty inferred.

## Method
Use main plus jib 20.45 m², lift and drag coefficients 1.5 and 0.5, hull resistance 18U² N. Assume 1.225 kg/m³ air, 1000 kg/m³ water, still water, steady trim and negligible unloaded turbine drag. With wind W at angle θ and speed U, apparent components are X=U+W cosθ and Y=W sinθ. Solve
     
    0.5 ρair S hypot(X,Y) (1.5Y−0.5X) = 18U² + D
    D = 2 ρwater A a(1−a) U²
    Pshaft = D(1−a)U

for axial induction a in [0,0.5]. The net electrical proxy is min(600,0.75 Pshaft)−1 W. Assume controllable loading even at very small a. A rating cap is not proof of feasible torque or regulation. The additional all-sails case is an area sensitivity only, with unchanged coefficients and no proof of trim. Fixed a=1/3 maximizes ideal disk power at fixed inflow. Allowing the boat to slow changes that optimum. Unloaded and adjustable loading provide the speed and power benchmarks.

## Results
At 10 knots true beam wind (5.144 m/s), main and jib:

| Case | Speed m/s | Shaft W | Estimated net W |
|---|---:|---:|---:|
| Unloaded | 5.103 | 0 | −1 |
| Fixed a=1/3 | 3.493 | 571.38 | 427.53 |
| Maximum shaft | 3.796 | 629.38 | 471.03 |
| Retain ≥90% speed | 4.593 | 386.58 | 288.94 |
| First 100 W crossing | 4.951 | 134.67 | 100 |

After optimization, solved the first target crossing at a=0.01258. Drag 27.55 N, speed loss 2.99%. Turbine drag work is about 136.38 W including wake loss. Wind thrust supplies this plus hull dissipation. Water and air receive momentum. Motor towing at matched speed must replace at least the drag work, so cannot provide an electrical surplus. No cyclic storage draw is credited.

At the reported trial wind and angle the model peaks at 99.81 W shaft, or 61.57 W shaft under the speed constraint. Proximity of the latter to 63 W is not validation because the trial induction and unloaded reference are unknown. Under constant coefficients the speed-constrained crossing occurs at 3.62 m/s beam wind by cubic scaling. Hull, sea state, generator cut-in and trim may invalidate this scaling. No claim of sustained power.

[Python](../models/icarus_ii_032_sailing_drag_20261220.py) · [JSON](../results/icarus_ii_032_sailing_drag_20261220.json). Ran python sail.py with identical contents. Force and power closure, unloaded null, 2001-point optimum checks, ideal conversion and target residual passed. The model optimum differs from the paper's approximate 500 W calculation, so retain it as an independent conditional estimate.

## Decision
Conditional PASS for sailing assistance at 10 knots. FAIL for the 63 W trial point. No TGT-100 promotion. The decisive test is paired unloaded and loaded speed through water under matched wind, with simultaneous turbine drag, loaded electrical delivery and all auxiliary consumption including any required steering and controls. Require ≥100 W net, ≤1 W auxiliaries and ≥90% speed retained over a complete service interval. No project-wide change.
