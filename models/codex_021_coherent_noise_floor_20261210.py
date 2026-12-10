"""Independent two-terminal spinless Landauer check. Energies in eV."""
from math import exp, fsum, isclose, sqrt

q = 1.602176634e-19
h = 6.62607015e-34
k = 1.380649e-23 / q
cold = 300.
bias = .010

def band(hot, low, high, bins):
    step = (high-low)/bins
    moments = []
    for i in range(bins):
        energy = low + (i+.5)*step
        a = 1/(1+exp(energy/(k*hot)))
        b = 1/(1+exp((energy-bias)/(k*cold)))
        rate = step*q/h
        j = rate*(a-b)
        noise = rate*(a*(1-a)+b*(1-b))  # unit transmission
        moments.append((j,noise,j*q*energy,j*q*(energy-bias)))
    j, noise, hot_heat, cold_heat = map(fsum, zip(*moments))
    power = q*bias*j
    assert isclose(hot_heat, power+cold_heat, rel_tol=1e-12)
    assert cold_heat/cold-hot_heat/hot > 0 and power > 0
    return noise/j, power, hot_heat, cold_heat

for hot, lo, hi in [(350.,.075,.085),(600.,.18,.19),(900.,.18,.19)]:
    f,p,qh,qc = band(hot,lo,hi,4096)
    fine = band(hot,lo,hi,8192)
    assert isclose(f,fine[0],rel_tol=1e-8)
    assert (f > 1) == (hot <= 2*cold)  # for these three specific filters only
    print(f"{hot:.0f}/{cold:.0f} K, {lo:.3f}..{hi:.3f} eV: F={f:.7f}, "
          f"P={p*1e12:.5f}, Qh={qh*1e12:.5f}, Qc={qc*1e12:.5f} pW")
current = 1e-12/bias
print(f"1 pW at 10 mV: I={current*1e12:.0f} pA; "
      f"one-sided noise amplitude must exceed {1e15*sqrt(2*q*current):.5f} fA/sqrt(Hz) at 350/300 K")
