"""python cycle.py. Cycle mean power, W."""
import json,math
def gate(eta,f):
    gross=100/(eta-f)
    fmax=eta/101
    assert abs(gross*eta-f*gross-100)<1e-9
    assert abs((eta-fmax)/fmax-100)<1e-9
    return dict(gross_needed=gross,fan_W=gross*f,max_fan_fraction=fmax,
                max_net_at_1W=(eta-f)/f if f else None,
                required_fraction_cut=1-fmax/f if f else None)
def circuit(n,v,r):
    # six identical parallel strings. n healthy modules and one weak
    V=n+v
    R=(n+r)/6
    I=V/(2*R)
    before=I*(V-I*R)
    after=6*n/4
    assert abs(after/before-n*(n+r)/V**2)<1e-9
    return after/before
assert abs(circuit(6,0,1)-7/6)<1e-9
assert circuit(6,1,1)<1
assert gate(1,0)['gross_needed']==100
assert abs(circuit(6,0,6*(1/.84-1))*.84-1)<1e-9
print(json.dumps(dict(ideal=gate(1,.11),conditioned=gate(.84,.11),
    single_bypass_gain_limit=circuit(6,0,1),
    bus_ceiling_no_fan=100*.84*circuit(6,0,1),
    bus_ceiling_full_budget=100*.84*circuit(6,0,1)-1,
    weak_R_ratio_at_100W_zero_fan=6*(1/.84-1),
    two_zero_modules_required_baseline=101/(.84*7/5)),indent=2))
