"""Python 3. SI. Two hypothetical wheels. Constant bearing torque."""
import json
from math import pi,sin,cos,isclose
J,w,M=8164.,150*pi/30,7.060788
S=2*M*w
gross,reported_loss,aux=3200.,1950.,1.
def compare(g,m,r):
    electric=S/m
    mechanical=g*S/r
    delta=electric-mechanical
    assert isclose(delta,S*(r-g*m)/(m*r),abs_tol=1e-10)
    # Residual assumes electric maintenance and aux included in reported loss.
    residual=reported_loss-electric-aux
    assert residual>=0
    return dict(generator=g,motor=m,mechanical_efficiency=r,
        electric_spin_W=electric,mechanical_shaft_diversion_W=S/r,
        forgone_electric_W=mechanical,delta_W=delta,
        break_even_efficiency=g*m,allowable_gross_penalty_fraction=delta/gross,
        residual_loss_W=residual,conditional_mean_net_W=gross-residual-aux-mechanical)
def cycle(n):
    # Idealized rectifier delivers M*(1-cos(2*pi*t/T)) to each wheel.
    T=6.
    dt=T/n
    v=w
    drive=loss=0.
    speeds=[v]
    for i in range(n):
        torque=M*(1-cos(2*pi*(i+.5)/n))
        end=v+(torque-M)*dt/J
        angle=(v+end)*dt/2
        drive+=2*torque*angle
        loss+=2*M*angle
        v=end
        speeds.append(v)
    assert isclose(v,w,abs_tol=1e-10)
    assert isclose(drive,loss) and isclose(loss/T,S)
    return (max(speeds)-min(speeds))*30/pi
ripple=cycle(8192)
assert abs(ripple-cycle(4096))<1e-8
assert isclose(ripple,2*M*6/(2*pi*J)*30/pi,rel_tol=1e-7)
assert w-M*6/J<w
assert abs(compare(.9,.9,.81)['delta_W'])<1e-8
print(json.dumps(dict(spin_W=S,peak_to_peak_rpm=ripple,
    no_drive_end_rpm=(w-M*6/J)*30/pi,
    cases=[compare(.9,.9,.9),compare(.95,.95,.9),compare(.9,.9,.8)]),indent=2))
