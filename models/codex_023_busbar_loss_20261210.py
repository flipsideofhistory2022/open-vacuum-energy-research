"""Python 3, standard library. Source: Liu et al., doi:10.3390/app13042603, Tables 5 and 6."""
from math import isclose, pi, cos
from statistics import mean

temperature = list(range(25, 66, 5))
resistance = [5267, 5319, 5378, 5441, 5501, 5545, 5591, 5635, 5657]  # microohm/m
current = [136, 169, 194, 226, 254]  # A rms
output = [.21, .34, .48, .66, .84]  # mW
slope = sum((t-mean(temperature))*(r-mean(resistance))
            for t, r in zip(temperature, resistance)) / sum(
                (t-mean(temperature))**2 for t in temperature)
secants = [(b-a)/5 for a, b in zip(resistance, resistance[1:])]
print(f"OLS slope {slope:.6f} microohm/(m K); adjacent secants {min(secants):.2f} to {max(secants):.2f}")
print("A  break_even_nOhm  uniform_1m_mK  uniform_80mm_mK  in_phase_uV")
for i, p in zip(current, output):
    budget = p*1e-3/i**2
    integral = budget/(slope*1e-6)
    print(f"{i} {budget*1e9:.6f} {integral*1e3:.6f} {integral/.08*1e3:.6f} {budget*i*1e6:.6f}")
    assert isclose(i*i*slope*1e-6*integral, p*1e-3)
i = current[-1]
p = output[-1]
print("254 A: adjacent-secant conditional 1m break-even range (mK)",
      *(round(p*1e6/i**2/k, 6) for k in (max(secants), min(secants))))
print("synthetic 80mm raised cosine: peak_K mean_over_1m_mK delta_line_mW net_mW")
for peak in (-.04, 0., .04):
    n = 10000
    profile = [peak*(1-cos(2*pi*(j+.5)/n))/2 for j in range(n)]
    integral = .08*mean(profile)
    assert isclose(integral, .08*peak/2, abs_tol=1e-14)
    loss = i*i*slope*1e-3*integral
    print(f"{peak:.3f} {integral*1000:.6f} {loss:.6f} {p-loss:.6f}")
