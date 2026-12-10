"""HARV2 aggregate energy ledger. Primary values are rounded, in J and s."""
from math import isclose, sqrt

period = 240
terminal = 11.2
assert isclose(7.5 + 5.7 - 2, terminal)
print(f"Terminal cycle average: {1000*terminal/period:.3f} mW")
print(f"Active-material specific power: {terminal/period/0.0417:.3f} W/kg")
# Reconstruct gross return consistently with each reading of charge work.
for supplied in (2.0, 2.3):
    returned = terminal + supplied
    eta = 0.90
    bus = eta*returned - supplied/eta
    print(f"Input {supplied:.1f} J, return {returned:.1f} J: "
          f"symmetric break-even {sqrt(supplied/returned):.4f}, "
          f"90% paths yield {bus:.4f} J or {1000*bus/period:.3f} mW")
    for step in range(1, 101):
        efficiency = step/100
        converted = efficiency*returned - supplied/efficiency
        loss = supplied*(1/efficiency-1) + (1-efficiency)*returned
        assert isclose(converted+loss, terminal, abs_tol=1e-12)
        assert converted <= terminal+1e-12
        assert (converted > 0) == (efficiency > sqrt(supplied/returned))

hot, cold = 98+273.15, 11+273.15
carnot = 1-cold/hot
heat_min = terminal/carnot
rejected = heat_min-terminal
assert isclose(rejected/cold, heat_min/hot)
print(f"Two-bath reversible limit: {carnot:.4f}, "
      f"at least {heat_min:.3f} J hot heat, {rejected:.3f} J cold rejection")
print("PASS 200 conversion scenarios and reversible entropy balance")
