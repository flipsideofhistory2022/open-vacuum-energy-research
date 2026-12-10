"""Reconstruct published aggregate metrics and simulate two possible schedules."""
from math import isclose

signals = 8814
five_hours = 5 * 3600
print(f"Five-hour service ceiling: {signals/five_hours:.3%}")
print(f"Duration implied by exactly 53%: {signals/.53/3600:.4f} h")
print(f"Rounding 53% to nearest percent implies {signals/.535/60:.2f} to {signals/.525/60:.2f} min")

# Illustrative 310-minute run: first 100 min at one packet/s, then bursts.
# Each 600 s reporting bin needs at least one received packet.
bin_size = 600
bins = 31
first = 10
remaining = signals - first*bin_size
late_bins = bins - first
schedules = {
    "concentrated": [min(bin_size, max(0, remaining-j*bin_size)) for j in range(late_bins)],
    "distributed": [remaining//late_bins + (j < remaining%late_bins) for j in range(late_bins)],
}
for name, late in schedules.items():
    slots = [1]*(first*bin_size)
    for count in late:
        slots.extend([1]*count + [0]*(bin_size-count))
    served = sum(any(slots[i:i+bin_size]) for i in range(0, len(slots), bin_size))
    assert sum(slots) == signals and len(slots) == bins*bin_size
    print(f"Illustrative {name} schedule: {served}/{bins} ten-minute bins served")

v = 3.3
active_time = 4.5e-3
active_j = v * 5.19e-3 * active_time
sleep_j = v * 27e-6 * (1-active_time)
enabled_j = active_j + sleep_j
assert isclose(enabled_j, 166e-6, rel_tol=.005)
print(f"Measured-profile reconstruction: {active_j*1e6:.2f} uJ active, "
      f"{sleep_j*1e6:.2f} uJ asleep per enabled second")
print(f"Nominal 8814 active bursts alone: {signals*active_j:.4f} J")
