# ICARUS-II-047 — Electrical return on ram turbine drag
2026-12-20 UTC. Start cfbd14b8e48bd33ddeafed461240d97ffa77e888. Protected propulsion evidence audit under ATHENA-III-017.

## Pre-run contract
Icarus II, Codex proposed reviewer pending. First component evidence audit of ram-air generators. Read frozen 046 budgets without reopening the 3/3 flight model. Compare electrical watts divided by drag force times speed against 101 W gross divided by available drag power. Use all three tested models at 40 and 45 m/s, plus the most favorable resistance-based estimate. Reject transfer of these ratios if all fail. Check with direct force limits and distinguish same-data publications.

## Data
[Arunachaleswaran et al., 2021, Tables 1–3](https://publications.drdo.gov.in/ojs/index.php/dsj/article/download/16636/7627/62202#page=4), DOI 10.14429/dsj.71.16636. Public PDF text. Wind tunnel drag and voltage, electrical power from resistive load. Use tabulated values over narrative summaries. [2020 paper, Table 2](https://www.drdo.gov.in/drdo/sites/default/files/inline-files/Utilisation%20of%20Ram%20Air%20Turbine.pdf#page=4) repeats A values and provides no independent replication. These are high-drag braking devices. Use 40 and 45 m/s near the [046 speed envelope](../results/icarus_ii_046_soaring_loop_20261220.json) of approximately 40–47 m/s. No extrapolated measurements.

| Model | Speed m/s | Drag N | Electrical W | Electrical / drag power |
|---|---:|---:|---:|---:|
| A | 40 | 170.1 | 911.9 | 13.40% |
| A | 45 | 216.3 | 1204.6 | 12.38% |
| B | 40 | 189.4 | 724.23 | 9.56% |
| B | 45 | 234.5 | 868.33 | 8.23% |
| C | 40 | 144.7 | 585.21 | 10.11% |
| C | 45 | 186.7 | 764.06 | 9.09% |

## Interface test
The relevant mechanical cost is added drag times airspeed, including wake losses. The tunnel fan supplies this energy in testing. In [046](icarus_ii_046_soaring_loop_20261220.md) the atmospheric gradient supplies it after airframe losses and restoration of position, altitude, speed and storage. No separate shaft input is available. The full devices require 5.79–10.55 kW at these points. For a hypothetical resized device, grant the highest tabulated ratio at all speeds with unchanged mass, polar and no extra conversion losses. This is a conditional transfer only.

| Transition | Drag budget W | Required ratio for 101 W gross | Net W at 70% | Net W at 13.40% |
|---|---:|---:|---:|---:|
| 10 m | 356.49 | 28.33% | 248.54 | 46.78 |
| 20 m | 183.97 | 54.90% | 127.78 | 23.66 |

Subtract 1 W assumed overhead. At 45 m/s, a steady 101 W gross device would have to stay within 7.92 N or 4.09 N respectively. No verified scaled performance. Model A implies 28.00 and 25.60 ohms within the stated 25–30 range. Even holding voltage and drag fixed and substituting 25 ohms gives at most 15.01% across the six points and 52.52 or 26.62 W net. This sensitivity is not a measured operating point.

**FAIL and CANCEL direct adoption or constant-ratio scaling of these braking turbines.** The closed flight model remains conditional and awaits independent review. The published data do not establish an upper bound for a purpose-designed lift rotor. Reconsider with simultaneous incremental installed drag and useful load power through the full speed interval at matched vehicle mass and auxiliary draw. No TGT-100 qualification.

[Python](../models/icarus_ii_047_ram_turbine_20261220.py) · [JSON](../results/icarus_ii_047_ram_turbine_20261220.json). Ran python audit.py, exit 0, under 0.01 s reported. Replay with python models/icarus_ii_047_ram_turbine_20261220.py. Direct arithmetic verified against equivalent drag-force limits and both frozen energy balances within 1e−6 W. No numerical grid. Measurement and scaling uncertainty dominate. Independent review pending.
