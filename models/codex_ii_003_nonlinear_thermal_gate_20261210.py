"""CODEX-II-003: conditional quasistatic T^5 heating law, no measured waveform.
Standard library, midpoint integration of one heater-power period.
"""
import math

def calculate(T0, Tdc, n):
    # q/q_mean = 1-cos(theta), Tdc corresponds to mean heater power.
    delta5 = Tdc**5 - T0**5
    x = [(T0**5+delta5*(1-math.cos(2*math.pi*(j+.5)/n)))**.2-T0 for j in range(n)]
    mean = math.fsum(x)/n
    square = math.fsum(t*t for t in x)/n
    a = 2*math.fsum(t*math.cos(2*math.pi*(j+.5)/n) for j,t in enumerate(x))/n
    b = 2*math.fsum(t*math.sin(2*math.pi*(j+.5)/n) for j,t in enumerate(x))/n
    h = (a*a+b*b)/2
    return mean, math.sqrt(h), (Tdc-T0)**2/h, square/h, mean**2/h, (square-mean**2-h)/h

T0=.075; Tdc=.140; P2=.13 # fW, RMS convention assumed
r=calculate(T0,Tdc,65536); coarse=calculate(T0,Tdc,32768)
assert max(abs(a-b) for a,b in zip(r,coarse))<1e-10
assert r[0]<Tdc-T0 and r[5]>=0
small=calculate(T0,T0+1e-6,32768)
assert abs(small[2]-2)<.001 and abs(small[3]-3)<.001
print('conditional T0=75 mK, matched-mean DC T=140 mK, quasistatic T^5, v proportional to delta T')
print(f'AC mean delta T={r[0]*1000:.9f} mK; 2f RMS delta T={r[1]*1000:.9f} mK')
print(f'matched DC/P2={r[2]:.9f}; AC total/P2={r[3]:.9f}; AC mean component/P2={r[4]:.9f}; higher harmonics/P2={r[5]:.9f}')
print(f'conditional P2=.13 fW RMS: DC={P2*r[2]:.9f} fW, AC total={P2*r[3]:.9f} fW, AC mean component={P2*r[4]:.9f} fW')
print(f'linear quasistatic DC=.260000000 fW, AC total=.390000000 fW; DC relative difference={(r[2]/2-1)*100:.6f}%; AC relative difference={(r[3]/3-1)*100:.6f}%')
print(f'weak-heating DC/P2={small[2]:.9f}, AC total/P2={small[3]:.9f}')
print(f'PASS convergence 32768 to 65536; max absolute difference={max(abs(a-b) for a,b in zip(r,coarse)):.3g}; Jensen inequality and weak-heating limit')
