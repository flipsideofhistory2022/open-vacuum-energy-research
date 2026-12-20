"""Python 3. SI. Single vertical ISWEC rig wheel, nominal SKF friction."""
from math import pi,isclose
import json
m,J,g,d,mu,rpm=10000.,8164.,9.80665,.08,.0018,150.
w=rpm*pi/30
torque=.5*mu*m*g*d
power=torque*w
energy=.5*J*w*w
dt=3600.
end=w-dt*torque/J
loss=.5*J*(w*w-end*end)
assert end>0 and isclose(loss,torque*(w+end)*dt/2)
assert isclose(power,mu*m*g*pi*d*rpm/60)
assert 3200-1950==1250 and power>1
assert isclose(.5*(mu/power)*m*g*d*w,1)
print(json.dumps(dict(field_net_W=3200-1950,field_capture_width_m=1250/4600,
    allowable_fraction_of_reported_losses=1/1950,
    nominal_torque_Nm=torque,spin_maintenance_W=power,
    max_torque_Nm=1/w,max_mu_full_axial_load=mu/power,
    max_fraction_axial_load_at_nominal_mu=1/power,stored_Wh=energy/3600,
    coast_one_hour_rpm=end*30/pi,ideal_restore_Wh=loss/3600,
    one_W_startup_days=energy/86400),indent=2))
