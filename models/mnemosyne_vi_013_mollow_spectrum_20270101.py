#!/usr/bin/env python3
"""MNEMOSYNE-VI-013: audit Astafiev et al. arXiv:1002.4944v1 Fig 3A.
Usage: python model.py 1002.4944v1.pdf > results.json
Dependencies: PyMuPDF, numpy, scipy. No figure is redistributed.
"""
import hashlib
import json
import sys
from pathlib import Path
import fitz
import numpy as np
from scipy.integrate import trapezoid
from scipy.optimize import least_squares

pdf = Path(sys.argv[1])
doc = fitz.open(pdf)
assert len(doc) == 5
pg = doc[2]
assert "Experimental data is shown by the open circles" in " ".join(pg.get_text().split())
draw = pg.get_drawings()
# Identify the red theoretical path and consecutive black-stroked,
# white-filled 4-Bezier circle markers; verify chart ticks by geometry.
red_i = [i for i,d in enumerate(draw) if d['type']=='s'
         and d['color']==(1.,0.,0.) and len(d['items'])==198
         and 330<d['rect'].x0<333 and 427<d['rect'].x1<429]
assert len(red_i)==1
i = red_i[0]
circles = draw[i+1:i+101]
assert len(circles)==100 and all(
    d['type']=='fs' and d['color']==(0.,0.,0.) and d['fill']==(1.,1.,1.)
    and len(d['items'])==4 and all(t[0]=='c' for t in d['items'])
    and 2.4<d['rect'].width<2.6 and 2.4<d['rect'].height<2.6
    for d in circles)
assert draw[i+101]['type']!='fs'
xt = np.array([draw[k]['rect'].x0 for k in (i-49,i-43,i-37,i-31,i-25)])
yt = np.array([draw[k]['rect'].y0 for k in (i-22,i-17,i-12,i-7)])
xlabels = np.arange(-100,101,50)
ylabels = np.arange(4)
a,b = np.polyfit(xt,xlabels,1)
c,e = np.polyfit(yt,ylabels,1)
assert max(abs(a*xt+b-xlabels))<0.1 and max(abs(c*yt+e-ylabels))<0.01
m = np.array([((d['rect'].x0+d['rect'].x1)/2,
               (d['rect'].y0+d['rect'].y1)/2) for d in circles])
items = draw[i]['items']
assert all(t[0]=='l' for t in items)
r = np.array([list(items[0][1])]+[list(t[2]) for t in items])
x,y = a*m[:,0]+b,c*m[:,1]+e
u,v = a*r[:,0]+b,c*r[:,1]+e
assert np.all(np.diff(x)>0) and np.all(np.diff(u)>0)
assert x[0]>u[0] and x[-1]<u[-1] and min(y)>0
# x in MHz, plotted S in 1e-24 W/Hz, integral in fW: 1e-3
h,f,g1,g2,split = 6.62607015e-34,10.204e9,6.9e7,4.5e7,57.
incident = 10**((-112-30)/10)*1e15
def eq3(x, gc=g2, gs=(g1+g2)/2, gain=1.):
    w=2*np.pi*1e6*np.asarray(x)
    om=2*np.pi*1e6*split
    return gain*h*f*g1/8/1e-24*(gs/((w+om)**2+gs**2)
        +2*gc/(w*w+gc**2)+gs/((w-om)**2+gs**2))
def power(x,y):
    return float(trapezoid(y,x)*1e-3)
def segment(x,y,lo,hi):
    assert x[0]<=lo<hi<=x[-1]
    inside=(x>lo)&(x<hi)
    z=np.r_[lo,x[inside],hi]
    return power(z,np.interp(z,x,y))
p=power(x,y)
plot=segment(u,v,x[0],x[-1])
model=power(x,eq3(x))
bands={}
for label,lo,hi in [('left',-90,-30),('center',-30,30),('right',30,90)]:
    z=np.linspace(lo,hi,2001)
    bands[label]={'bounds_MHz':[lo,hi],'markers_fW':segment(x,y,lo,hi),
                  'published_red_fW':segment(u,v,lo,hi),
                  'printed_Eq3_fW':power(z,eq3(z))}
# Sensitivity only: an unknown constant nonnegative additive offset.
# Not a background estimate; wings contain real Lorentzian signal.
offsets={str(k):power(x,y-k) for k in [0.,.05,.1,.2]}
# Fit the *published red vector*, not data, to detect numerical/shape
# mismatch with printed Eq. 3. All fit parameters are diagnostic only.
# Fixed g1 and splitting; vary gc, gs and overall multiplier.
fit=least_squares(lambda q:eq3(u,q[0]*1e7,q[1]*1e7,q[2])-v,
                  [4.5,5.7,1.],bounds=([.1,.1,.1],[20.,20.,5.]))
linked=least_squares(lambda q:eq3(u,q[0]*1e7,(g1+q[0]*1e7)/2,q[1])-v,
                     [4.5,1.],bounds=([.1,.1],[20.,5.]))
# axis calibration perturbation: maximum tick residual applied as
# uniform y-axis offset and independent span error on x scale.
dy=float(max(abs(c*yt+e-ylabels)))
dx=float(max(abs(a*xt+b-xlabels)))
paxis=[power(x*(1+s*2*dx/200),y+t*dy) for s in [-1,1] for t in [-1,1]]
result={
 'source':{'arxiv':'1002.4944v1','doi':'10.1126/science.1181918','page':3,
           'figure':'3A','pdf_sha256':hashlib.sha256(pdf.read_bytes()).hexdigest()},
 'markers':len(x),'red_vertices':len(u),'data_range_MHz':[float(x[0]),float(x[-1])],
 'red_range_MHz':[float(u[0]),float(u[-1])],
 'marker_spacing_MHz':[float(min(np.diff(x))),float(max(np.diff(x)))],
 'tick_calibration':{'MHz_per_pt':a,'MHz_intercept':b,'PSD_units_per_pt':c,
                      'PSD_intercept':e,'max_x_residual_MHz':dx,'max_y_residual_PSD_units':dy},
 'incident_local_calibrated_fW':incident,
 'same_marker_span':{'markers_fW':p,'red_vector_fW':plot,'printed_Eq3_fW':model,
                     'marker_percent_incident':100*p/incident,
                     'marker_vs_red_percent':100*(p/plot-1),
                     'marker_vs_Eq3_percent':100*(p/model-1)},
 'full_red_span_fW':power(u,v),
 'Eq3_full_200MHz_fW':power(np.linspace(-100,100,10001),eq3(np.linspace(-100,100,10001))),
 'peaks_1e-24_W_per_Hz':{'marker':float(max(y)),'red':float(max(v)),
                         'printed_Eq3_at_zero':float(eq3(0)),
                         'marker_detuning_MHz':float(x[np.argmax(y)]),
                         'red_detuning_MHz':float(u[np.argmax(v)])},
 'red_peak_vs_Eq3_percent':100*(max(v)/eq3(0)-1),
 'red_vs_Eq3_rms_PSD_units':float(np.sqrt(np.mean((v-eq3(u))**2))),
 'bands':bands,'conditional_offset_sensitivity_fW':offsets,
 'axis_only_sensitivity_fW':[min(paxis),max(paxis)],
 'red_shape_diagnostic':{'gc_s-1':fit.x[0]*1e7,'gs_s-1':fit.x[1]*1e7,
                         'gain':fit.x[2],'rms_PSD_units':float(np.sqrt(np.mean(fit.fun**2))),
                         'fit_success':bool(fit.success)},
 'red_linked_width_diagnostic':{'gc_s-1':linked.x[0]*1e7,
      'gs_s-1':(g1+linked.x[0]*1e7)/2,'gain':linked.x[1],
      'rms_PSD_units':float(np.sqrt(np.mean(linked.fun**2))),
      'fit_success':bool(linked.success)},
 'boundary':'One directional, modulated/differentiated, calibrated published PSD after elastic-carrier cancellation; not a raw measurement, two-port balance, useful load or whole-system efficiency.'
}
assert .1<p<.13 and abs(plot-p)<.002 and abs(model-p)<.005
print(json.dumps(result,indent=2,allow_nan=False))
