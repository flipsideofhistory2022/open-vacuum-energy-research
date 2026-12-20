"""Python 3. SI. Published coefficients and explicit conditional transfers."""
from math import isclose
import json
rho,u,need=1000.,.840,101.
flux=.5*rho*u**3
avg,peak=.22,.308
area=need/(avg*flux)
small=need/(peak*flux)
assert isclose(small*avg*flux,need*avg/peak)
assert isclose(area*avg*flux-1,100)
eta=.8
rotor=flux*.39*eta
assert isclose(rotor*(avg/(.39*eta)),flux*avg)
print(json.dumps(dict(flux_W_m2=flux,avg_W_m2=avg*flux,peak_W_m2=peak*flux,
    required_projected_m2=area,peak_sized_m2=small,
    peak_sized_mean_net_W=small*avg*flux-1,
    rotor_efficiency_to_tie=avg/.39,conditional_rotor_W_m2=rotor,
    conditional_rotor_area_m2=need/rotor,rotor_fill_fraction_to_tie=avg/(.39*eta),
    equivalent_drag_N_ideal=need/u),indent=2))
