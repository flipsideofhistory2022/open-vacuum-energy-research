"""Reconstruct section 4.6 on a 100 kWh charge basis. All energies in kWh."""
from itertools import product
from math import isclose

charge = 100.0
stored = 99.8
block = 91.4
net_electric = 23.0
gross_electric = 0.27 * block
coolant = 0.60 * block
block_losses = 0.13 * block
aux_residual = gross_electric - net_electric
battery = 0.85
heat_store = 0.90

# Residual includes the gross-to-net deduction and rounding of source fractions.
ledger = [charge-stored, stored-block, block_losses, aux_residual, net_electric, coolant]
assert isclose(sum(ledger), charge)
required_heat = (charge-net_electric/battery)*heat_store
def separate_charge(useful_heat):
    return net_electric/battery + useful_heat/heat_store

# Simulate delivering from none to all of the coolant heat at the same service.
for step in range(1001):
    useful = coolant*step/1000
    other = sum(ledger[:4]) + coolant-useful
    assert isclose(charge, net_electric+useful+other)
    assert separate_charge(useful) < charge

# Robustness to independently rounding 91.4%, 60%, and 23% to nearest shown digit.
# These brackets describe sensitivity to reporting precision, not measurement error.
rounding = [e/battery + b*s/heat_store
            for e,b,s in product((22.5,23.5),(91.35,91.45),(.595,.605))]
print(f"100 kWh in: charge-side remainder {ledger[0]:.3f}, storage/loop loss {ledger[1]:.3f}, "
      f"block loss {block_losses:.3f}, gross-to-net remainder {aux_residual:.3f}, "
      f"net electricity {net_electric:.3f}, radiator heat {coolant:.3f} kWh")
print(f"Heat needed for parity: {required_heat:.3f} kWh; coolant shortfall {required_heat-coolant:.3f} kWh")
print(f"Required fraction of coolant heat: {required_heat/coolant:.4f}")
print(f"Separate charge at full recovery: {separate_charge(coolant):.3f} kWh")
print(f"Nearest-digit sensitivity, full recovery: {min(rounding):.3f}..{max(rounding):.3f} kWh")
print(f"Direct heat storage efficiency for parity at full recovery: {coolant/(charge-net_electric/battery):.4f}")
print("PASS 1001 capture fractions and energy closures")
