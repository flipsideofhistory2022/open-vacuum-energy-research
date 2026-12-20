"""Python 3, numpy and scipy. SI units."""
import json
from math import sin,cos,tanh,atanh,hypot,pi
import numpy as np
from scipy.optimize import root
from scipy.integrate import solve_ivp
T,V0,C,g,m,R,W = 6.090608845,97.46909778*.44704,45*.44704,9.80665,5.,30.,25*.44704
w = 2*pi/T
def trial(p,width,N,report=False):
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
    t=np.linspace(0,T,4096,endpoint=False)
    n,cl,v,d,s,H=np.array([rhs(i,j,True) for i,j in zip(t,sol.sol(t).T)]).T
    assert abs(d.mean()+Q-s.mean())<1e-5
    assert max(abs(h-h0),abs(X),abs(Y),abs(L/T-V0))<1e-6
    return dict(width_m=width,parameters=p.tolist(),net_W=.7*Q-1,
        shear_W=s.mean(),drag_W=d.mean(),peak_g=n.max(),mean_CL_ratio=cl.mean(),
        peak_CL_ratio=cl.max(),speed_range_ms=[v.min(),v.max()],
        closure=[X,Y,h-h0],balance_error_W=s.mean()-d.mean()-Q,
        passes=bool(.7*Q-1>=100 and n.max()<=10 and cl.mean()<=1 and H.min()>0))
out=[]
for width in [10,20,0]:
    p=root(trial,[43.,-.25,0.,350 if width else -350],args=(width,32),tol=1e-10)
    assert p.success
    r=trial(p.x,width,32,True)
    fine=trial(p.x,width,128,True)
    assert abs(r['peak_g']-fine['peak_g'])<1e-6
    out.append(fine)
assert out[-1]['net_W']<0
from scipy.optimize import brentq
def solve_width(width):
    p=root(trial,out[1]['parameters'],args=(width,32),tol=1e-10)
    assert p.success
    return p.x
boundary=brentq(lambda d:.7*solve_width(d)[3]-101,20,30,xtol=1e-8)
limit=trial(solve_width(boundary),boundary,128,True)
assert abs(limit['net_W']-100)<1e-5 and limit['peak_g']<10
print(json.dumps(dict(cases=out,threshold_m=boundary),indent=2))
