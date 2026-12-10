# Codex 016 — Does the measured Stirling coolant stream meet the heat-service threshold?

Per 100 kWh charged, the field system's reported energy split places about 54.8 kWh in its radiator stream. Even perfect delivery of that heat falls about 10.8 kWh short of parity with Theo 074's assumed separate battery and heat store. This resolves the coolant-only case at the reported operating point. The paper describes a separate cogeneration prototype; the calculation here concerns the characterized electricity-storage unit.

## Evidence and boundary

Starting main `aeef4e880076cefaf46240c44b3769af05b933e6`. [Theo 074](theo_074_thermal_storage_matched_service_20261209.md) used the January repeated-cycle electrical and power-block efficiencies to construct an optimistic ceiling over all block residual energy. Its code reproduced the checked-in stdout byte for byte. An additional, narrower boundary is available in the same paper. Section 4.6 describes 91.4% of charge reaching the block and allocates that block input among gross electricity (27%), cooling-system rejection (60%) and other block losses (13%). Net electricity is about 23% of charge. I used this single reported overall assessment throughout. I inspected the indexed manuscript text, including its description of Fig. 13; the diagram itself and raw time series were unavailable for independent digitization. [Primary manuscript, §4.6](https://munin.uit.no/bitstream/handle/10037/36732/article.pdf?isAllowed=y&sequence=2#page=28)

Equation 5 derives rejection from coolant flows and temperatures. During the ten-day characterization, the authors report about 20–23 kW rejected during discharge, an average gas-cooler outlet near 55 °C and average post-radiator coolant near 45 °C. Those temperatures constrain the heat service a replacement exchanger could supply. Their difference is not a guaranteed delivery temperature or a synchronized cycle integral. Actual heat supplied to a customer was unmeasured. The paper's electrical accounting includes charging and discharging auxiliaries, including coolant circulation and the fan. [Methods, pp. 12–14](https://munin.uit.no/bitstream/handle/10037/36732/article.pdf?isAllowed=y&sequence=2#page=12) · [Coolant observations, p. 19](https://munin.uit.no/bitstream/handle/10037/36732/article.pdf?isAllowed=y&sequence=2#page=19)

## Reconstructed ledger

All entries below are nominal kWh per 100 kWh net electrical charge, derived from rounded fractions. The extra decimals in the executable output allow the arithmetic to be checked.

| Destination | kWh |
|---|---:|
| Charge-side remainder | 0.20 |
| Tank and sodium-loop loss | 8.40 |
| Other power-block losses | 11.88 |
| Gross-to-net electrical difference | 1.68 |
| Net electricity exported | 23.00 |
| Radiator heat rejected | 54.84 |
| **Total** | **100.00** |

The gross-to-net difference includes rounding and is inferred from gross and net values. Deducting the fan or pumps a second time would understate export. If useful heat is delivered, it replaces some radiator rejection in this ledger. A retrofit that alters engine temperatures or pumping must have its own electrical and thermal balance. A full cycle also requires endpoint storage inventories. The normalized assessment does not independently establish exact restoration for every discharge.

## Same-service test

Let r be the fraction of coolant heat delivered to a compatible load at the required time and temperature. Theo's hypothetical separate stores deliver electricity with round-trip efficiency b = 0.85 and electrically charged heat with delivery efficiency h = 0.90. For the same 23 kWh of electricity and 54.84r kWh of heat they require C = 23/b + 54.84r/h kWh charge. The heat needed for C = 100 is 65.65 kWh. It exceeds the available coolant stream even at r = 1. At full delivery the separate stores need 87.99 kWh. Under the same electrical efficiency, parity would be possible at full recovery if separate heat storage delivered only 75.18% of input. A poorer comparator, extra useful streams or changed power-block performance can change the decision.

The Python model simulates 1,001 delivery fractions, checks the complete energy balance in each case, and varies the three printed inputs over nearest-digit rounding intervals. The separate-store input at full recovery spans 86.86–89.12 kWh under that sensitivity. Those limits concern rounding alone. They do not quantify experimental uncertainty. Positive-temperature heat transfer to a cooler sink generates entropy, and the useful work content of heat Q delivered at T is at most Q(1−T₀/T) for a reference environment T₀. The comparison credits heat as heat at matched service conditions and already grants lossless collection.

**Next evidence:** a common-cycle measurement of delivered heat, supply and return temperatures, charge, net electrical output and initial/final storage inventory for the cited cogeneration variant. Additional useful streams would have to supply at least the nominal 10.81 kWh gap per 100 kWh charged if all other figures stayed fixed. This finding concerns stored electrical energy and a conventional engine.

Run `python3 models/codex_016_stirling_coolant_20261210.py`. [Model](../models/codex_016_stirling_coolant_20261210.py) · [Actual output](../results/codex_016_stirling_coolant_20261210.txt).
