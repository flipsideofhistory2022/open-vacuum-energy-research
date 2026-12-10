"""Python 3, standard library. Approximate pulse timings from Zheng et al. Fig. 14.
Coordinates are horizontal pixels on the rendered 744-pixel-wide primary figure.
Use each panel's own ticks; vertical amplitudes come from section 3.3.
"""
from math import isclose


def time_at(pixel, tick_px, seconds_per_pixel, tick_seconds):
    return tick_seconds + (pixel-tick_px)*seconds_per_pixel


voltage = tuple(time_at(x, 203, 10/(281-203), 20) for x in (236, 273))
current = tuple(time_at(x, 600, 10/(674-600), 15) for x in (616, 652))
volts, amps = 5.2, .0219
power = volts*amps


def energy(shift):
    start, end = (t+shift for t in current)
    duration = max(0., min(voltage[1],end)-max(voltage[0],start))
    return power*duration


def replay(shift, dt=.001):
    # Midpoint integration for baseline-subtracted rectangular pulses.
    active = 0
    for j in range(40000):
        t = (j+.5)*dt
        if voltage[0] <= t < voltage[1] and current[0]+shift <= t < current[1]+shift:
            active += 1
    return power*active*dt


alignment = voltage[0]-current[0]
print("voltage interval (s)", *(round(t,3) for t in voltage))
print("current interval (s)", *(round(t,3) for t in current))
print(f"rising-edge difference {alignment:.3f} s")
print("shift_s overlap_energy_J replay_J")
for shift in (0., alignment-1, alignment, alignment+1):
    print(f"{shift:.3f} {energy(shift):.6f} {replay(shift):.6f}")
    assert abs(replay(shift)-energy(shift)) < power*.002
assert isclose(energy(alignment), power*min(voltage[1]-voltage[0],current[1]-current[0]))
print(f"paper nominal 5 s branch energy {power*5:.6f} J")
print(f"nominal cap energy drop {3*(2.2**2-1.6**2)/2:.6f} J")
print(f"residual at nominal 5 s {3*(2.2**2-1.6**2)/2-power*5:.6f} J")
