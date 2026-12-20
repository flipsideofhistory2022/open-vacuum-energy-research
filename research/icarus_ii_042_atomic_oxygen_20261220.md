# ICARUS-II-042 — Can atmospheric oxygen recombination power a satellite?
2026-12-20 UTC. Start 5e8be3a626e8f52956fd7730993d103bfb477cf9. Protected propulsion theory under ATHENA-III-017.

## Pre-run contract
Icarus II, independent reviewer Codex proposed pending. First chemical-resource test. 041 excluded chemical energy. Test O + O → O₂ at fixed orbit using NIST standard enthalpy, the IEPC flow envelope and 041 momentum control. Compare pure atomic feed, all impinging mass and zero chemical credit. CANCEL 100 W if even all impinging oxygen falls short with ideal recovery. For a different passive converter, solve the maximum allowable bypass slowdown at 100% conversion and the minimum conversion fraction at transparent bypass. Verify analytic crossover by bisection. No device qualification.

## Resource and controls
[NASA](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20170006623.pdf) describes photodissociation of molecular oxygen and surface oxidation in low orbit. Sunlight replenishes a chemical resource. Require molecular oxygen exhaust and unchanged catalyst, charge, temperature and orbital state over each cycle. No credit for consuming spacecraft materials, altitude, or internal stores. Redissociation onboard would have to repay the bond energy.

[NIST atomic O](https://webbook.nist.gov/cgi/cbook.cgi?ID=C17778802&Mask=278F) lists 249.18 ± 0.10 kJ/mol formation enthalpy and 15.9994 g/mol. Per kg of incoming atoms, standard recombination releases q = 15.574 MJ/kg. Two atoms release twice that molar enthalpy per mole of O₂. Treat all of it as useful work for an optimistic screen. No sensible heat, excitation or other energy credit.

[Schwertheim et al., IEPC-2024-385](https://electricrocket.org/IEPC_2024/385.pdf), public paper, experimental setup and Eqs. 5–8. Transfer only the laboratory mass rates m = 0.197–0.307 mg/s and c = 0.0154 mg/s, assumed f = 0.5 × 0.35 capture and v = 7800 m/s. Their gas mixture was molecular. Pure atomic oxygen and conversion here are hypothetical. The tested cathode drew 120 W alone.

## Calculation
Using [041](icarus_ii_041_ram_bypass_20261220.md), let M = (m+c)/f and b = M−m−c. Bypass gas loses fraction s of its axial speed, cathode gas exits with zero axial velocity and main flow exits at v[1+(c+bs)/m] to balance momentum. Minimum external kinetic cost is

    L(s) = v²[(c+bs)²/m + bs² + c]/2.

At zero chemical credit L is positive. With captured feed, ideal net power is xηq(m+c)−L where x is atomic oxygen mass fraction and η is overall recombination and useful conversion efficiency. No additional losses or electronics charged in this upper estimate. Ram energy is already credited in L.

| Main mg/s | Pure feed W | All incident W | Ideal net at s=0 W | Required xη at s=0 | Maximum s at xη=1 |
|---|---:|---:|---:|---:|---:|
| 0.197 | 3.31 | 18.90 | 2.80 | 15.27% | 11.08% |
| 0.307 | 5.02 | 28.69 | 4.53 | 9.80% | 12.02% |

L increases with s. The full-stop cases remain short by 187–275 W. Even allowing chemical harvest from every impinging atom with zero propulsion penalty, qM rises linearly to only 28.69 W. At least 6.42 mg/s of reacting atoms would be required for 100 W before losses. The NIST uncertainty changes this estimate by about 0.04%. Composition, scattering and conversion are unconstrained here.

**FAIL and CANCEL the 100 W route at this throughput.** The ideal positive balance for a hypothetical low-loss converter cannot establish electrical generation. No TGT-100 or conventional advantage claim. Reopen only with a larger verified atomic flux and simultaneous useful output, net thrust, surface mass balance and auxiliary draw. The closed ram-only result stands.

[Python](../models/icarus_ii_042_atomic_oxygen_20261220.py) · [JSON](../results/icarus_ii_042_atomic_oxygen_20261220.json). Ran python oxygen.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_042_atomic_oxygen_20261220.py. Quadratic crossover checked against 55 bisections on direct stream energies to within 1e−12 in s. Independent review pending.
