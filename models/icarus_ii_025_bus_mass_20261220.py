"""ICARUS-II-025. Mass feasibility only. Power in kW unless marked."""
from math import ceil, floor
import json
g,R,k=9.80665,1.9,20
p,eta,s,V=1.476,.96,2.7,200
m=.071
pin=p/eta
a=1-1/R
room=p*k*a/g-p/s
assert room>0
assert abs(1.5*k*a/g-1.5/2.65-1.5/.96/.216*m-.3694331350299096)<1e-10

def row(n,cells):
    margin=n*room-cells*m
    f=n*p*k
    assert abs(f-g*(f/(g*R)+n*p/s+cells*m+margin))<1e-10
    return dict(units=n,cells=cells,margin_kg=margin,
        current_A=n*pin*1000/V,cell_W=n*pin*1000/cells,
        threshold_N_kW=g*(n*p/s+cells*m)/(a*n*p),
        ideal_minutes=cells*18*60/(n*pin*1000))

minimum=ceil(V/4.2)
nominal=ceil(V/3.6)
max_n=floor(60*V/(1000*pin))
cases=[row(n,nominal) for n in range(1,max_n+1)]
energy_mass=pin*1000/6/18*m
print(json.dumps(dict(available_kg=room,max_cells=floor(room/m),
    max_direct_V=floor(room/m)*4.2,limit_cell_g=room/minimum*1000,
    best_voltage=row(1,minimum),nominal_single=cases[0],
    shared_positive=[r for r in cases if r['margin_kg']>0],
    shared_positive_100W=[r['units'] for r in cases if r['margin_kg']>0 and r['cell_W']<=100],
    ten_min_kg_margin_per_unit=room-energy_mass,
    ten_min_threshold=g*(p/s+energy_mass)/(a*p),
    single_40s_Wh=pin*1000/90),indent=2))
