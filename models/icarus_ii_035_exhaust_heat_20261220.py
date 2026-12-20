"""python exhaust.py. SI units."""
import json,math
flow=4.4e-3/60
drop=5*3100
water=flow*drop
gas=.0448*287*(539.1+273.15)/101325
pcu=.84
pump=10
def test(p,dp,alt):
    dc=p*pcu-pump
    paper=(p-pump)*pcu
    avoided=dc/alt-gas*dp
    threshold=dc/alt/gas
    assert abs(avoided*alt+gas*dp*alt+pump+p*(1-pcu)-p)<1e-7
    assert abs(dc/alt-threshold*gas)<1e-7
    return dict(bus_W=dc,paper_bus_W=paper,avoided_shaft_W=avoided,
                equivalent_electric_W=alt*avoided,parity_Pa=threshold)
def pair(factor,alt):
    small=test(138*factor,520,alt)
    large=test(228*factor,1550,alt)
    diff=large['avoided_shaft_W']-small['avoided_shaft_W']
    limit=90*factor*pcu/alt/gas
    assert abs(diff-gas*(limit-1030))<1e-7
    return dict(small=small,large=large,incremental_limit_Pa=limit,
                extra_shaft_saved_W=diff)
assert math.isclose(water,5*flow*3100)
assert test(0,0,.5)['avoided_shaft_W']==-20
print(json.dumps(dict(hydraulic_W=water,maximum_per_sink_Pa=1/(5*flow),
     gas_m3_s=gas,measured_gross_case=test(40,520,.5),
     enhanced=pair(1,.5),strong_alt=pair(1,.7),
     stressed=pair(40/46,.7),incremental_alt_parity=90*pcu/(1030*gas)),indent=2))
