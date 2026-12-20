"""ICARUS-II-024. SI except kW, kWh and minutes where labeled."""
import json
g,R,P,eta,s = 9.80665,1.9,1.5,.96,2.65
cell = .071
energy = 3.6*5/1000
def case(watts,minutes):
    cells = max(1000*P/eta/watts,P/eta*minutes/60/energy) if watts else 0
    m = P/s+cells*cell
    threshold = g*m/(P*(1-1/R))
    def margin(k):
        F = P*k
        a = F/g-F/(g*R)-m
        assert abs(g*a-(F*(R-1)/R-g*m))<1e-10
        return a
    assert abs(margin(threshold))<1e-10 and margin(0)<0
    return dict(supply_kg=m,cells=cells,needed_N_per_kW=threshold,
                kg_left_at_10=margin(10),kg_left_at_20=margin(20))
assert abs(P*10/g-P*10/(g*R)-P*10/g*(1-1/R))<1e-10
print(json.dumps(dict(converter_only=case(None,0),
    nominal_current=case(3.6*60,0),hundred_W=case(100,0),
    ten_minutes=case(3.6*60,10),
    P13_N_per_kW=.59189*g/.06344,
    P13_remaining_kg_after_motor_and_four_cells=.59189-.045-4*cell,
    min_battery_kW_kg_at_20=P/eta/(P*20/g*(1-1/R)-P/s)),indent=2))
