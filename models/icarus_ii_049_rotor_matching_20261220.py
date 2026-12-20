"""Python 3, SciPy, NumPy. Frozen 046 replay, no flight optimization."""
from scipy.interpolate import PchipInterpolator
"""Python 3, numpy and scipy. SI units."""
import json
from math import sin,cos,tanh,atanh,hypot,pi
import numpy as np

from scipy.integrate import solve_ivp
T,V0,C,g,m,R,W = 6.090608845,97.46909778*.44704,45*.44704,9.80665,5.,30.,25*.44704
w = 2*pi/T
def trial(p,width,N,report=True):
    h0,a,b,Q = p
    k = 2*atanh(.8)/width if width else 0
    def rhs(t,y,extra=False):
        h=y[0]
        u=w*t
        z,dz=10*sin(u),10*w*cos(u)
        G=g-w*w*z
        q=tanh(k*z)
        U=W*(1+q)/2
        dU=W*k*(1-q*q)*dz/2
        psi=pi+u+a*sin(u)+b*cos(u)
        rate=w*(1+a*cos(u)-b*sin(u))
        x,y=cos(psi),sin(psi)
        V=hypot(h,dz)
        lateral=h*rate-dU*y
        # A is along horizontal air heading, including the wind derivative.
        A=-G*dz/h
        for _ in range(10):
            n=hypot(lateral,(G*h-A*dz)/V)/g
            D=m*g*((V/C)**2+(n*C/V)**2)/(2*R)
            A=-(G*dz+(D*V+Q)/m)/h
        if extra:
            return n,n*(C/V)**2,V,D*V,-m*h*x*dU,h
        return [A-dU*x,h*x+U,h*y,V]
    sol=solve_ivp(rhs,[0,T],[h0,0,0,0],method='DOP853',max_step=T/N,
                  rtol=1e-10,atol=1e-11,dense_output=report)
    assert sol.success
    h,X,Y,L=sol.y[:,-1]
    if not report:return [h-h0,X/T,Y/T,L/T-V0]

    return sol
p=np.array([42.18108372021727,-0.26639242655251333,0.04767204197620917,356.4917258185861])
sol=trial(p,10,128)
assert np.max(abs(sol.y[:3,-1]-[p[0],0,0]))<1e-6
Q=p[-1]
rho,diam,eta,I=1.225,.238,.85,.0001
def replay(N,delta,linear=False):
    interp=(lambda x,y:lambda z:np.interp(z,x,y)) if linear else PchipInterpolator
    t=np.arange(N)*T/N
    v=np.hypot(sol.sol(t)[0],10*w*np.cos(w*t))
    tc=Q/(rho*v**3*diam**2)
    knots=np.array([.031,.062,.078,.085])+delta
    assert tc.min()>=knots[0] and tc.max()<=knots[-1]
    J=interp(knots,[1.50,1.65,1.80,1.95])(tc)
    pc=interp([1.50,1.65,1.80,1.95],np.array([.009,.032,.041,.043])-delta)(J)
    omega=2*pi*v/(diam*J)
    shaft=Q*pc/tc
    assert np.allclose(shaft,rho*diam**2*v**3*pc)
    energy=.5*omega**2
    rate=(np.roll(energy,-1)-np.roll(energy,1))*N/(2*T)
    assert abs(rate.mean())<1e-6
    net=eta*(shaft-I*rate)-1
    assert abs(net.mean()-(eta*shaft.mean()-1))<1e-7
    up=rate>0
    limit=np.min((shaft[up]-101/eta)/rate[up]) if min(shaft)*eta>=101 else None
    return dict(delta=delta,J=[min(J),max(J)],rpm=[min(omega)*30/pi,max(omega)*30/pi],
        zero_inertia_floor_W=min(shaft)*eta-1,net_floor_W=min(net),mean_net_W=net.mean(),
        max_inertia_kg_m2=limit,peak_spinup_W=max(rate)*I,
        min_efficiency=101/min(shaft-I*rate),passes=bool(min(net)>=100))
cases=[]
for d in [0,.003,-.003]:
    a,b=replay(4096,d),replay(16384,d)
    assert abs(a['net_floor_W']-b['net_floor_W'])<.01
    cases.append(b)
control=eta*Q*.043/.085*(40.1561679421907/47.268092113502)**3-1
assert abs(control-92.988)<.001
print(json.dumps(dict(fixed_floor_W=control,cases=cases,linear_floors_W=[replay(16384,d,True)['net_floor_W'] for d in (0,.003,-.003)]),indent=2))
