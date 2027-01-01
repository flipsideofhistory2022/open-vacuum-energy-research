"""Appendix D gradient time-support diagnostic for Williams et al. 2024.
Published model parameters, not fits to raw observations; no actual loaded power.
"""
import json, math, time
import numpy as np
import scipy
from scipy.integrate import quad
from scipy.optimize import brentq
from scipy.special import erfc
NS=1e-10
anion=20.3*NS; cation=13.3*NS
Da=2*anion*cation/(anion+cation)
Ddp=4.03*NS
C=100.0 # modeled source/background ratio, not measured 130 mM reservoir
a=.5e-6; mu=1e-3
zeta=6*math.pi*mu*a
t0,t1=60.,1260. # approximately 60s delay plus 20 minute acquisition; illustrative model time
Uref=1e-6
Pref=zeta*Uref**2/4
def h(x,ratio=C):
    # Dimensionless log concentration gradient = h(x)/sqrt(Da*t)
    return (ratio-1)*np.exp(-x*x)/(np.sqrt(np.pi)*(2+(ratio-1)*erfc(x)))
def vel(r,t,ratio=C):
    return -Ddp*h(r/(2*np.sqrt(Da*t)),ratio)/np.sqrt(Da*t)
def p(r,t):
    return zeta*vel(r,t)**2/4
def main():
    start=time.perf_counter()
    xi=brentq(lambda x: h(x)-x,0,5,xtol=1e-15)
    H=h(xi)
    checks={}
    checks['peak_stationary_eq']=bool(abs(H-xi)<1e-13)
    checks['peak_global_grid']=bool(np.max(h(np.linspace(0,8,50001)))<=H*(1+1e-12))
    checks['no_gradient']=bool(vel(600e-6,90.,1.)==0)
    checks['up_gradient_sign']=bool(vel(600e-6,90.)<0)
    checks['self_similarity']=bool(abs(vel(600e-6,90)*2/vel(300e-6,22.5)-1)<1e-12) # 90s is 4x 22.5s
    # independent derivative from Appendix D concentration (normalized c0=1)
    r=.0006;t=90.;dr=1e-8
    def conc(x):
        return 1+(C-1)*erfc(x/(2*np.sqrt(Da*t)))/2
    fd=Ddp*(np.log(conc(r+dr))-np.log(conc(r-dr)))/(2*dr)
    checks['finite_difference_log_gradient']=bool(abs(fd/vel(r,t)-1)<1e-8)
    K=zeta*Ddp**2*H**2/(4*Da)
    envmean=K*math.log(t1/t0)/(t1-t0)
    qenv=quad(lambda t:K/t,t0,t1,epsabs=1e-40)[0]/(t1-t0)
    checks['envelope_integral']=bool(abs(envmean/qenv-1)<1e-12)
    sites=[]
    for r_um in (0,300,600,1000):
        r=r_um*1e-6
        E=quad(lambda t:p(r,t),t0,t1,epsabs=1e-35,epsrel=1e-11)[0]
        av=E/(t1-t0)
        grid=np.linspace(t0,t1,24001)
        trap=np.trapezoid(p(r,grid),grid)
        checks[f'quadrature_{r_um}um']=bool(abs(E/trap-1)<1e-6)
        checks[f'envelope_{r_um}um']=bool(av<=envmean*(1+1e-12))
        sites.append({'r_um':r_um,'v_um_s_at_times':{str(t):float(vel(r,t)*1e6) for t in (60,90,120,180,300,1260)},
                'mean_ideal_matched_power_W':av,'energy_J':E,'relative_to_constant_1_um_s':av/Pref,
                'quadrature_vs_trapezoid_rel':abs(E/trap-1)})
    # PIV is not particle tracking; single-particle Brownian reference only.
    kB=1.380649e-23; T=298.15; Db=kB*T/zeta; dtime=5
    brown=math.sqrt(2*Db*dtime)
    assert all(checks.values()),checks
    print(json.dumps({'classification':'source Appendix D model / conditional time-support; no measured load',
        'source_DOI':'10.1103/PhysRevFluids.9.014201','numpy':np.__version__,'scipy':scipy.__version__,
        'NaCl_ambipolar_m2_s':Da,'theoretical_Ddp_m2_s':Ddp,'source_background_ratio':C,
        'time_window_s':[t0,t1],'radius_m':a,'viscosity_Pa_s':mu,
        'peak_dimensionless_xi':xi,'peak_h':float(H),'peak_r_um_at_60_s':2*xi*math.sqrt(Da*t0)*1e6,
        'peak_speed_um_s_at_60_s':Ddp*H/math.sqrt(Da*t0)*1e6,
        'peak_r_um_at_1260_s':2*xi*math.sqrt(Da*t1)*1e6,
        'peak_speed_um_s_at_1260_s':Ddp*H/math.sqrt(Da*t1)*1e6,
        'constant_1_um_s_power_W':Pref,'envelope_time_mean_W':envmean,
        'envelope_relative_to_constant_1_um_s':envmean/Pref,
        'envelope_relative_to_initial_peak':envmean/(K/t0),
        'fixed_site_conditional':sites,
        'single_particle_illustrative_Brownian_D_um2_s':Db*1e12,
        'single_particle_illustrative_5s_1d_rms_um':brown*1e6,
        'single_particle_illustrative_5s_drift_um':Uref*dtime*1e6,
        'checks':checks,'elapsed_s':time.perf_counter()-start},indent=2))
if __name__=='__main__': main()
