"""Python 3. Table values in units of 1e21 atoms/cm^2, years."""
import json
from math import isclose
data = [(2,8.43,3.95,2.13),(4,2.15,1.04,2.07),(6,1.97,1.45,1.36),
        (7,4.22,1.49,2.83),(8,4.62,2,2.31),(9,.344,.77,.446),
        (10,.393,1.17,.336),(12,.297,.89,.334)]
seconds = 365.25*86400
area = 60*20*.3048**2
solar = 20000/area
atom = 249180/6.02214076e23
rows = []
for mission,total,yr,annual in data:
    assert isclose(total/yr,annual,rel_tol=.005)
    density = annual*1e25*atom/seconds
    assert isclose(density, total*1e21*atom/(1e-4*yr*seconds),rel_tol=.005)
    rows.append(dict(misse=mission,chemical_W_m2=density,
                     ideal_W_per_array=density*area,min_area_m2=100/density,
                     solar_parity_fraction=density/solar))
best = max(r['chemical_W_m2'] for r in rows)
assert best*area<100 and best<solar*.1
print(json.dumps(dict(area_m2=area,solar_reference_W_m2=solar,
    solar_10pct_area_for_100W=100/(solar*.1),best_case_area_ratio=.1*solar/best,
    annual_atoms_cm2_for_100W_in_array=100*seconds/(area*atom*1e4),
    cases=rows),indent=2))
