"""Python 3. SI. Table 1 and Figs 17-18 discussion."""
from math import ceil,isclose
import json
rho,mu,D,L,Re=999.729,.001004,.0889,.895,71100
v=Re*mu/(rho*D)
flux=.5*rho*v**3
area=101/(.22*500*.84**3)
assert isclose(v*rho*D/mu,Re)
rows=[]
for spacing,p,b in [(2.01,13.92,.7452),(2.57,12.38,.6041),(4.01,11.22,.6303)]:
    cp=b*16/27
    lower=max(D*L,p/(flux*cp))
    n=ceil(101/(.8*p))
    assert (n-1)*.8*p<101<=n*.8*p
    assert isclose(flux*cp*lower,p)
    rows.append(dict(spacing=spacing,depth_m=(1+2*spacing)*D,
        mechanical_W=p,cp_ceiling=cp,min_swept_m2=lower,
        min_amplitude_over_D=(lower/L/D-1)/2,
        max_amplitude_over_D_for_053=(area/(n*D*L)-1)/2,
        tolerable_loss=1-101/(n*.8*p),triplets=n,net_W=n*.8*p-1,min_array_swept_m2=n*lower,
        net_10pct_loss_W=n*.8*p*.9-1,triplets_10pct_loss=ceil(101/(.8*p*.9)),
        min_efficiency_at_n=101/(n*p),old_area_net_ceiling_W=flux*cp*area*.8-1,
        max_electrical_cp=.8*cp))
print(json.dumps(dict(speed_ms=v,flux_W_m2=flux,area_053_m2=area,
    tight_gain=13.92/11.22-1,rows=rows),indent=2))
