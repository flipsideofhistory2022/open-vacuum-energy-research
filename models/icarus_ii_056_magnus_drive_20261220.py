"""Python 3. SI. Scenario ratios, no rotor similarity law."""
from math import isclose
import json
savings=110000.
target=100.
limit=1.
def case(drive,net):
    available=savings+drive if net else savings
    duty=limit/drive
    ideal=available-drive
    assert isclose((duty*3600*available-3600*limit)/3600,duty*ideal)
    assert isclose((target/ideal)*drive,target/(ideal/drive))
    return dict(drive_W=drive,savings_already_net=net,
        full_net_ideal_W=ideal,allowed_seconds_per_hour=duty*3600,
        ideal_net_at_1W=duty*ideal,required_drive_for_100W=target*drive/ideal,
        net_at_1W_80pct=duty*(.8*available-drive),
        lost_service_at_80pct_W=.2*available)
rows=[case(d,n) for d in (20000.,30000.) for n in (True,False)]
assert max(x['ideal_net_at_1W'] for x in rows)<target
assert isclose((101*limit-limit),target)
print(json.dumps(dict(cases=rows,required_gross_ratio=101,
    illustrative_speed_ms=6,peak_thrust_N=70000,
    max_concurrent_drive_W_at_peak=70000*6/101),indent=2))
