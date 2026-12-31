"""Reproduce author-workbook arithmetic; source archive DOI 10.5281/zenodo.3956096.
Usage: python SCRIPT 'Final data.xlsx' PSD.zip
No raw time-domain records, force-spectrum fit or new physical model.
"""
import hashlib, io, json, math, pathlib, sys, zipfile
import numpy as np
import openpyxl
import scipy
from scipy import odr

wb_path, zip_path = map(pathlib.Path, sys.argv[1:])
wb_bytes, zip_bytes = wb_path.read_bytes(), zip_path.read_bytes()
checks = []
def check(label, cond):
    if not cond:
        raise AssertionError(label)
    checks.append(label)
def close(a,b,rtol=1e-12):
    return math.isclose(a,b,rel_tol=rtol,abs_tol=0)
def fingerprint(b):
    return dict(bytes=len(b), md5=hashlib.md5(b).hexdigest(), sha256=hashlib.sha256(b).hexdigest())
files = {'Final data.xlsx':fingerprint(wb_bytes), 'PSD.zip':fingerprint(zip_bytes)}
check('workbook md5', files['Final data.xlsx']['md5']=='5ace3ff7c9ae018c468ffac06d59dc87')
check('spectra md5', files['PSD.zip']['md5']=='0d3d79a4bd87f7f02b2219be83141b08')
s=openpyxl.load_workbook(io.BytesIO(wb_bytes),read_only=True,data_only=True)['Sheet1']
form=openpyxl.load_workbook(io.BytesIO(wb_bytes),read_only=True,data_only=False)['Sheet1']
v=lambda cell:s[cell].value
temps=[v(f'A{i}') for i in range(3,17)]
check('14 distinct ordered temperature rows',len(temps)==len(set(temps))==14 and temps==sorted(temps))
rows=[]
with zipfile.ZipFile(io.BytesIO(zip_bytes)) as z:
    dat={int(p.split('/')[-1][:-4]):p for p in z.namelist() if p.startswith('PSD/') and p.endswith('.dat')}
    check('temperature names exactly match workbook',set(dat)==set(temps))
    for i,t in enumerate(temps,3):
        a=np.loadtxt(io.BytesIO(z.read(dat[t])))
        step=np.diff(a[:,0])
        check(f'{t} mK 3 finite positive columns',a.ndim==2 and a.shape[1]==3 and np.isfinite(a).all() and (a>0).all())
        check(f'{t} mK strictly increasing frequency',np.all(step>0))
        x=v(f'C{i}');q=v(f'B{i}');fr=math.sqrt(v(f'G{i}'))
        check(f'{t} mK T/Q formula',close(x,t/1000/q))
        check(f'{t} mK fitted frequency inside archive band',a[0,0]<fr<a[-1,0])
        rows.append(dict(T_mK=t,Q=q,fit_frequency_Hz=fr,bin_count=len(a),frequency_range_Hz=[float(a[0,0]),float(a[-1,0])],median_bin_step_Hz=float(np.median(step)),nominal_intrinsic_linewidth_Hz=fr/q,bin_step_to_linewidth=float(np.median(step))/(fr/q)))
B0,B1,e0,e1=map(v,['D20','D23','E20','E23'])
kb,k,ek,f,ef=map(v,['K20','L20','M20','N20','O20'])
check('workbook frequency mean squared then square root',close(f,math.sqrt(np.mean([v(f'G{i}') for i in range(3,17)]))))
force=lambda a,b,stiff,freq: 4*kb*stiff*a/(2*math.pi*freq*b)
central=force(B0,B1,k,f)
check('central force residual',close(central,v('L26')))
cached_terms={c:v(c) for c in ['K23','L23','M23','N23']}
derivatives={'K23':abs(central)*ek/k,'L23':abs(central)*ef/f,'M23':abs(4*kb*k/(2*math.pi*f*B1))*e0,'N23':abs(central)*e1/B1}
for c in ['K23','L23','M23']:
    check(c+' matches absolute partial derivative',close(cached_terms[c],derivatives[c]))
check('N23 actual formula references M20', 'M20' in form['N23'].value and 'L20' not in form['N23'].value)
check('N23 mismatch identity',close(cached_terms['N23'],derivatives['N23']*ek/k))
# Independent centered finite-difference check of slope partial derivative.
h=B1*1e-5
numeric=abs((force(B0,B1+h,k,f)-force(B0,B1-h,k,f))/(2*h))*e1
check('slope derivative finite difference',close(numeric,derivatives['N23'],2e-9))
err_old=sum(cached_terms.values());err_new=sum(derivatives.values())
check('workbook sum cached',close(err_old,v('M26')))
factor=v('M29')
upper_old=err_old*factor;upper_fixed=err_new*factor
check('published workbook fixed-factor arithmetic',close(upper_old,v('N29')))
check('corrected slope term strictly increases workbook linear sum',err_new>err_old)
m=k/(2*math.pi*f)**2
# Independent diagnostic fit, NOT exact original regression: assume relative x uncertainty 1.19%.
hi=[i for i in range(3,17) if v(f'A{i}')>=100]
check('ten high-temperature rows',len(hi)==10)
x=np.array([v(f'C{i}') for i in hi])/1e-7
y=np.array([v(f'D{i}') for i in hi])/1e-19
sy=np.array([v(f'E{i}') for i in hi])/1e-19
fit=odr.ODR(odr.RealData(x,y,sx=.0119*x,sy=sy),odr.Model(lambda b,x:b[0]+b[1]*x),beta0=[0,3.29]).run()
check('diagnostic ODR convergence',fit.info in [1,2,3] and np.isfinite(fit.beta).all())
print(json.dumps(dict(runtime=dict(python=sys.version.split()[0],numpy=np.__version__,scipy=scipy.__version__,openpyxl=openpyxl.__version__),source_DOI='10.5281/zenodo.3956096',files=files,checks_passed=len(checks),checks=checks,spectra=rows,total_bins=sum(r['bin_count'] for r in rows),excluded_middle_bin_count_per_author_instruction=6,high_T_rows=len(hi),high_T_spectral_resolution_to_intrinsic_width_range=[min(r['bin_step_to_linewidth'] for r in rows if r['T_mK']>=100),max(r['bin_step_to_linewidth'] for r in rows if r['T_mK']>=100)],source_workbook=dict(B0=B0,B1=B1,eB0=e0,eB1=e1,k=k,ek=ek,f=f,ef=ef,central_force_PSD_N2_per_Hz=central,actual_N23_formula=form['N23'].value,cached_uncertainty_terms=cached_terms,corrected_uncertainty_terms=derivatives,numeric_slope_term=numeric,old_linear_uncertainty=err_old,corrected_linear_uncertainty=err_new,factor_held_fixed=factor,old_upper=upper_old,fixed_factor_sensitivity_upper=upper_fixed,relative_change=upper_fixed/upper_old-1,mode_mass_kg=m,old_conditional_power_W=upper_old/(4*m),fixed_factor_sensitivity_power_W=upper_fixed/(4*m)),diagnostic_ODR=dict(assumption='relative x uncertainty 1.19%; reported B errors; no exact fit reproduction claimed',intercept=float(fit.beta[0])*1e-19,slope=float(fit.beta[1])*1e-12,sd_intercept=float(fit.sd_beta[0])*1e-19,sd_slope=float(fit.sd_beta[1])*1e-12,residual_variance=float(fit.res_var),stopreason=fit.stopreason)),indent=2,allow_nan=False))
