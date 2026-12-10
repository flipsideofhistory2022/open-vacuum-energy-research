"""Check section 3's daily operation budget against a periodic sensor fleet."""
from fractions import Fraction

day = 24 * 3600
interval = 10 * 60
events_per_sensor = day // interval
batch_events = 139
charge_time = 492
processing_time = 550
quoted_budget = Fraction("24406.8")
exact_budget = Fraction(day * batch_events, charge_time)

# Model a pooled workload with staggered reporting phases, no packet losses,
# free buffering, and a repeatable event credit arriving at the quoted rate.
def day_balance(nodes):
    due = [0] * interval
    for node in range(nodes):
        due[node * interval // nodes] += 1
    requests = sum(due[t % interval] for t in range(day))
    assert requests == nodes * events_per_sensor
    return requests, quoted_budget - requests

print(f"Events/sensor/day: {events_per_sensor}")
print(f"Generation-based estimate: {float(exact_budget):.2f} events/day "
      f"(paper rounds seconds/event first: {float(quoted_budget):.1f})")
for nodes in (169, 170, 339):
    requests, margin = day_balance(nodes)
    print(f"{nodes} sensors: {requests} events/day; quoted budget margin {float(margin):+.1f}")
assert day_balance(169)[1] >= 0 > day_balance(170)[1]
print(f"339 sensors need a mean interval >= {float(339*day/quoted_budget/60):.3f} min")
print(f"Conditional sequential-batch rate: {day*batch_events/(charge_time+processing_time):.2f} events/day")
# Check the no-input output-capacitor energy, independent of the event-count model.
cap_j = Fraction(33,100) * (Fraction(328,100)**2 - Fraction(286,100)**2) / 2
print(f"No-input control capacitor window: {float(cap_j):.6f} J; "
      f"per 78 recorded activations incl. standby: {1000*float(cap_j)/78:.3f} mJ/activation")
