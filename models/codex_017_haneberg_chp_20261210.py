"""Haneberg nominal CHP service. Energies are kWh per assumed 13-hour cycle."""
from math import isclose

hours = 13
electric = 11 * hours
engine_heat = 25 * hours
battery = 0.85
direct_store = 0.90
minimum_charge = electric + engine_heat  # restored, electrically charged plant
parity = electric / battery + engine_heat / direct_store
cop_limit = engine_heat / (battery * minimum_charge - electric)
print(f"Nominal electric / engine heat: {electric} / {engine_heat} kWh")
print(f"CHP input floor: {minimum_charge} kWh")
print(f"Direct-storage parity input at full delivery: {parity:.3f} kWh")
print(f"Available loss margin: {parity-minimum_charge:.3f} kWh")
print(f"Useful heat fraction needed even at lossless CHP: "
      f"{(minimum_charge-electric/battery)*direct_store/engine_heat:.4f}")
print(f"Battery-powered heat pump COP for parity with ideal CHP: {cop_limit:.4f}")

# A rectangular nominal discharge is an assumption. Test partial heat delivery
# and account for ambient heat explicitly for the competing heat pump.
for i in range(1001):
    fraction = i / 1000
    useful = engine_heat * fraction
    rejected = engine_heat - useful
    assert isclose(electric + useful + rejected, minimum_charge)
    hp_electric = useful / cop_limit
    ambient_heat = useful - hp_electric
    alternative_input = (electric + hp_electric) / battery
    battery_loss = alternative_input * (1-battery)
    assert isclose(alternative_input + ambient_heat,
                   electric + useful + battery_loss)
    assert alternative_input <= minimum_charge + 1e-10
assert isclose(alternative_input, minimum_charge)
print("PASS 1001 heat-delivery fractions; both first-law balances close")
