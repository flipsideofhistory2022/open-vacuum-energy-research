"""python thermal.py sim.xlsx"""
import openpyxl,sys,json,hashlib,math
from pathlib import Path
raw=Path(sys.argv[1]).read_bytes()
assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()=='ca965d31c059e214e6ee28dbe66f38bccbef525f'
book=openpyxl.load_workbook(sys.argv[1],data_only=True)
R,T,B,r,S,sigma=8.314462618,300.,400.,.03,1360.,5.670374419e-8
rad=sigma*(B**4-T**4)
sky=sigma*T**4
def test(name,m,mu,f,t,q,i,j):
    a=list(book[name].values)
    d=float(a[f-1][j].split('=')[1])
    assert d in (50,100)
    v=math.sqrt(2*R*T/m)
    p=d*mu*v/r
    scale=p*v*(B-T)/T
    assert math.isclose(scale,2*d*mu*R*(B-T)/(m*r))
    def state(k):
        for h in (f,t,q):
            assert a[h-1][j]==a[f-1][j] and a[h+k][0]==(.5 if k else 0)
        return a[f+k][j]*scale/v,-a[t+k][j]*scale,a[q+k][j]*scale
    F,U,Q=state(0)
    G,V,H=state(i)
    L=G/F
    if d==100:
        assert abs(L*Q/H-(1.3781814558308565 if name=='Force' else 1.38756649073159))<1e-10
    # Required incident fluxes Q+e*rad and 2H+e*rad
    def gain(e): return L*(Q+e*rad)/(2*H+e*rad)
    def threshold(z): return (2*z*H-L*Q)/((L-z)*rad)
    assert abs(gain(threshold(1))-1)<1e-10 and 2*H>Q and L>1.01
    hi=min(1,(S-max(Q,2*H))/rad)
    cooling=max(U,2*V)/sky
    return dict(delta=d,pressure_Pa=p,solid_bottom=Q,perforated_bottom=H,
        solid_top=U,perforated_top=V,minimum_perforated_incident=2*H,
        top_required_emissivity=cooling,
        warmest_black_sink_K=T*(1-cooling)**.25 if cooling<=1 else None,
        gain_at_eps_02=gain(.2),best_vs_lossless_solid=gain(0),
        solid_incident_eps02=Q+.2*rad,perf_incident_eps02=2*H+.2*rad,eps_parity=threshold(1),
        eps_gain_1pct=threshold(1.01),eps_upper=hi,
        max_gain_if_cooled=gain(hi) if hi>=0 else None,
        pass_screen=hi>max(0,threshold(1.01)) and cooling<=1)
print(json.dumps(dict(sky=sky,rad=rad,
    He=[test('Force',.004002602,19.9e-6,2,17,31,5,j) for j in (9,10)],
    Ar=[test('Ar',.039948,22.7e-6,2,8,13,1,j) for j in (9,10)]),indent=2))
