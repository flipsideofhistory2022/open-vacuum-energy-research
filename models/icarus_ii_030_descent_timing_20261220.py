"""python timing.py. All energies in deliverable joules."""
import math,json
power=sum([.280,.048,.048,.020,.020])
debt=1391+203
surplus=310
def case(v,p=power,eta=.9):
    off=1000/v*p
    gain=eta*(surplus+off)-off
    assert abs(gain-(eta*surplus-(1-eta)*off))<1e-9
    critical=(debt/6+off)/(surplus+off)
    assert abs(6*(critical*(surplus+off)-off)-debt)<1e-8
    n=math.ceil(debt/gain) if gain>0 else None
    assert n is None or (n-1)*gain<debt<=n*gain
    return dict(descent_s=1000/v,off_J=off,deep_upper_J=gain,
                eight_upper_J=6*gain-debt,min_deep=n,minimum_eta=critical)
assert abs(case(.25,0)['eight_upper_J']-80)<1e-8
assert case(.25,eta=1)['eight_upper_J']==266
limit=(.9*surplus-debt/6)/.1
assert abs(case(.25,limit*.25/1000)['eight_upper_J'])<1e-8
print(json.dumps(dict(W=power,nominal=case(.25),optimistic=case(.284),
    computer_only=case(.284,.28),allowed_off_J=limit,
    alternative_supply_fraction=1-limit/case(.25)['off_J'],
    favorable_rounding_J=6*(.9*310.5-.1*power*1000/.2845)-(1390.5+202.5)),indent=2))
