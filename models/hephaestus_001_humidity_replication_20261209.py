from math import sqrt, log
R=9000.; Rin=10e6; peak=51.5e-6; t=86400.; f=0.1
V=sqrt(peak*R); I=V/R
print(f'Published peak equivalent: {V:.6f} V, {I*1e6:.3f} uA')
print(f'10 Mohm meter parallel load: {1/(1/R+1/Rin):.3f} ohm; meter/load power ratio {R/Rin:.6f}')
for P in (peak, f*peak, 1e-6, 0.1e-6):
    v=sqrt(P*R); q=v/R*t; E=P*t; ex=8.314462618*298.15/.01801528*log(1/.7)
    print(f'{P*1e6:.3f} uW: V={v:.6f} V, E/day={E:.6f} J, Q/day={q:.6f} C, C(4e)={q*.012011/(4*96485.33212)*1e6:.6f} mg, water min={E/ex*1e6:.6f} mg')
# Conservative interval from an absolute voltage error and fractional load tolerance.
def bounds(v, dv=.002, tol=.01):
    return max(abs(v)-dv,0)**2/(R*(1+tol)), (abs(v)+dv)**2/(R*(1-tol))
for v in (.0,.02,.095,.215,.681):
    lo,hi=bounds(v); print(f'V={v:.3f} V: P interval [{lo*1e6:.6f},{hi*1e6:.6f}] uW')
    assert lo<=v*v/R<=hi
assert abs(V*I-peak)<1e-15
