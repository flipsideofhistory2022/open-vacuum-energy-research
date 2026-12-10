"""Single-pass NaCl audit of Platek-Mielczarek et al., Table 2 and Fig. 3."""
import math

F = 96485.33212  # C/mol
RT = 8.314462618 * 298.15  # J/mol, assumed temperature
pairs = 5
flow = 0.21e-3  # L/s per saline stream, total stack flow
high, low = 1.0, 0.01  # mol/L
axis_limit = 0.050  # A, Figure 3c horizontal axis ends here
threshold = 0.10  # mol/L, independent NaCl conductivity reference

def availability(h, l):
    """Ideal fully dissociated salt, fixed equal volume flows; returns W."""
    mean = (h + l) / 2
    return 2 * RT * flow * (h * math.log(h / mean) + l * math.log(l / mean))

shift = pairs * axis_limit / (F * flow)
required_current = F * flow * (threshold - low) / pairs
feed = availability(high, low)
residual = availability(high - shift, low + shift)
# Simulate reversible incremental salt transfers at the terminal-current ceiling.
# Each parcel exchanges with the two streams at their local chemical potentials.
count = 4096
delta = shift / count
work = math.fsum(2 * RT * flow * delta *
                 math.log((high - (i + 0.5) * delta) / (low + (i + 0.5) * delta))
                 for i in range(count))
assert math.isclose(work, feed - residual, rel_tol=1e-8)
assert availability(.505, .505) == 0 and low + shift < threshold
assert math.isclose((high - shift) + (low + shift), high + low)
print(f"Maximum current-coupled salt flux: {pairs * axis_limit / F * 1e6:.4f} umol/s")
print(f"Single-pass dilute outlet at 50 mA: {low + shift:.6f} mol/L")
print(f"Current for 0.10 M outlet: {required_current:.6f} A ({required_current / axis_limit:.3f} x axis limit)")
print(f"Maximum aggregate flow for 0.10 M at 50 mA: {pairs * axis_limit / (F * (threshold - low)) * 1000:.5f} cm3/s")
print(f"Ideal feed availability: {feed:.6f} W")
print(f"Ideal remaining availability at 50 mA: {residual:.6f} W")
print(f"Ideal availability consumed: {feed - residual:.6f} W; integrated: {work:.6f} W")
