"""Python 3 and NumPy. Deterministic quadrature and seeded envelope simulations."""
import numpy as np
from numpy.polynomial.legendre import leggauss

power = 5e-18
width = 30e3
duration = 20e-6
carrier = 316.23e6
planck = 6.62607015e-34
z = np.pi*width*duration
fraction = 2*(z+np.expm1(-z))/z**2

# Four sorted times. s sums the first and third gaps; y is the middle gap.
nodes, weights = leggauss(32)
nodes, weights = (nodes+1)/2, weights/2
fourth = 0.
for s, ws in zip(nodes, weights):
    y = (1-s)*nodes
    integrand = s*(1-s-y)*np.exp(-z*s)*(16+8*np.exp(-4*z*y))
    fourth += ws*(1-s)*np.dot(weights, integrand)
target = fourth/fraction**2
print(f"incident_setting_W {1e-3*10**(-12.6):.9g} line_photons_per_s {power/(planck*carrier):.9g}")
print(f"coherence_us {1e6/(np.pi*width):.6f} fraction {fraction:.8f}")
print(f"line_energy_J {power*duration:.8g} projected_J {fraction*power*duration:.8g}")
print(f"analytic_normalized_fourth phase {target:.8f} Gaussian 2")
rng = np.random.default_rng(240310)
shots, steps = 50000, 160
decay = np.exp(-z/steps)
phase = rng.uniform(-np.pi, np.pi, shots)
def normal_field():
    return (rng.normal(size=shots)+1j*rng.normal(size=shots))/np.sqrt(2)

field = normal_field()
phase_sum = np.zeros(shots, complex)
gauss_sum = np.zeros(shots, complex)
for _ in range(steps):
    phase_sum += np.exp(1j*phase)
    gauss_sum += field
    phase += np.sqrt(2*z/steps)*rng.normal(size=shots)
    field = decay*field + np.sqrt(1-decay**2)*normal_field()
for label, total, expected in (("phase", phase_sum, target), ("Gaussian", gauss_sum, 2.)):
    intensity = np.abs(total/steps)**2
    mean = intensity.mean()
    ratio = np.mean(intensity**2)/mean**2
    print(f"simulation {label} mean {mean:.8f} normalized_fourth {ratio:.8f}")
    assert abs(mean-fraction)<.014 and abs(ratio-expected)<.045
