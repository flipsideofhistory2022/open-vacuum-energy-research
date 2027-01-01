"""Digitized Fig. 3(c), Démoré et al. PRL 112, 174302 (2014).
Replays numerical profile without PDF; --pdf verifies figure centers from author manuscript.
Does not infer actual moving force, load or source power.
"""
import argparse, hashlib, json, math, time
from pathlib import Path
import numpy as np
from scipy.ndimage import distance_transform_edt,maximum_filter,label,center_of_mass

# Native figure raster coordinate origin upper-left, from exported Dundee accepted PDF p5.
# Only red filled circles (Target A, delta x_1), first through first clearly positive point.
CENTERS=np.array([(149,827),(154,835),(160,802),(166,795),(172,785),(178,782),
 (184,775),(190,767),(196,756),(202,748),(208,735.5),(214,727),(220,717),
 (226,706),(232,698),(244,678)],float)
# Observed tick-pixel centers, calibrated to labels of Fig. 3(c).
XT=np.array([[0,101],[10,220],[20,339],[30,458],[40,577]],float)
YT=np.array([[-1,809],[-.5,754],[0,698.5],[.5,643],[1,588],[1.5,532.5],[2,477]],float)
def calibrate():
    sx,ox=np.polyfit(XT[:,0],XT[:,1],1)
    sy,oy=np.polyfit(YT[:,0],YT[:,1],1)
    assert sx>0 and sy<0
    return sx,ox,-sy,oy
def centers_from_image(rgb,rmin=170,gmax=100):
    r,g,b=rgb[:,:,0].astype(float),rgb[:,:,1].astype(float),rgb[:,:,2].astype(float)
    m=(r>rmin)&(g<gmax)&(b<gmax)&(r>2*g)
    m[:480]=False; m[844:]=False; m[:,:110]=False; m[:,251:]=False
    d=distance_transform_edt(m)
    mx=(d==maximum_filter(d,size=5))&(d>4)
    lab,n=label(mx)
    raw=sorted([(x,y) for y,x in center_of_mass(mx,lab,range(1,n+1))])
    # Validate manually identified markers, not infer unseen points: restrict
    # to a local 2-pixel neighborhood to avoid connected-line saddle peaks.
    found=[]
    for seed in CENTERS:
        near=[pt for pt in raw if np.max(np.abs(np.array(pt)-seed))<=2]
        assert near,seed
        found.append(np.mean(near,axis=0))
    return np.array(found)
def area_unit(a,b): # integral max(0, line between a,b) over interval length 1
    if a>=0 and b>=0:return (a+b)/2
    if a<=0 and b<=0:return 0.
    v,w=max(a,b),min(a,b)
    return v*v/(2*(v-w))
def calc(c):
    sx,ox,sy,oy=calibrate()
    z=(c[:,0]-ox)/sx # mm
    pull=(c[:,1]-oy)/sy # positive means force toward source, mN
    assert np.all(np.diff(z)>0)
    assert pull[0]>0 and pull[-1]<0
    intervals=np.diff(z)
    units=np.array([area_unit(a,b) for a,b in zip(pull[:-1],pull[1:])])
    area=float(np.sum(intervals*units)) # 1 mN mm = 1 uJ
    positive=np.where(pull>0)[0]
    i=positive[-1]
    assert i<len(pull)-1 and np.all(pull[:i+1]>0) and np.all(pull[i+1:]<0)
    zc=z[i]+(z[i+1]-z[i])*pull[i]/(pull[i]-pull[i+1])
    dist=zc-z[0]
    assert dist>0
    # Non-statistical conservative pixel sensitivity: each center and zero +/-1px,
    # scale from tick endpoints +/-2px per span. Allows independent interval bounds.
    xsc_lo,xsc_hi=sx-2/40,sx+2/40
    ysc_lo,ysc_hi=sy-2/3,sy+2/3
    raw=c[:,1]-oy
    lo=np.array([min((v+s)/k for s in (-2,2) for k in (ysc_lo,ysc_hi)) for v in raw])
    hi=np.array([max((v+s)/k for s in (-2,2) for k in (ysc_lo,ysc_hi)) for v in raw])
    dpx=np.diff(c[:,0])
    lower=sum(max(0,w-2)/xsc_hi*area_unit(a,b) for w,a,b in zip(dpx,lo[:-1],lo[1:]))
    upper=sum((w+2)/xsc_lo*area_unit(a,b) for w,a,b in zip(dpx,hi[:-1],hi[1:]))
    # Direct independent fine-grid quadrature across piecewise-linear curve
    zz=np.linspace(z[0],z[-1],100001)
    num=float(np.trapezoid(np.maximum(np.interp(zz,z,pull),0),zz))
    stroke_z=np.r_[z[:i+1],zc]; stroke_f=-np.r_[pull[:i+1],0.]
    work_in=float(np.trapezoid(stroke_f[::-1],stroke_z[::-1]))
    work_return=float(np.trapezoid(stroke_f,stroke_z))
    checks={'positive_pull_sign':bool(pull[0]>0),'single_zero_crossing':bool(np.count_nonzero(np.diff(pull>0))==1),
      'analytic_vs_fine_quadrature':bool(abs(num-area)<1e-7),
      'coordinate_uncertainty_bounds_contain_center':bool(lower<=area<=upper),
      'peak_times_distance_envelope':bool(area<=max(pull)*dist),
      'return_path_same_field_signed_work_cancels':bool(abs(work_in+work_return)<1e-12 and abs(work_in-area)<1e-12),
      'zero_force_control':area_unit(0,0)==0,
      'crossing_triangle_control':abs(area_unit(1,-1)-.25)<1e-15}
    assert all(checks.values())
    return {'calibration':{'x_px_per_mm':sx,'x_origin_px':ox,'y_px_per_mN':sy,'y_zero_px':oy,
      'max_x_tick_residual_px':float(max(abs(XT[:,1]-(sx*XT[:,0]+ox)))),
      'max_y_tick_residual_px':float(max(abs(YT[:,1]-(-sy*YT[:,0]+oy))))},
      'digitized_points':[{'x_px':x,'y_px':y,'z_mm':q,'F_net_mN':-f} for (x,y),q,f in zip(c,z,pull)],
      'range_start_mm':z[0],'zero_crossing_mm':zc,'attractive_measured_span_mm':dist,
      'peak_pull_mN':float(max(pull)),'mean_quasistatic_pull_mN':area/dist,
      'conditional_quasistatic_work_uJ':area,'peak_times_span_uJ':float(max(pull)*dist),
      'mean_to_peak_force_ratio':float(area/dist/max(pull)),
      'pixel_sensitivity_uJ':[float(lower),float(upper)],
      'signed_stroke_work_uJ':work_in,'signed_return_work_uJ':work_return,
      'numerical_quadrature_uJ':num,'quadrature_error_uJ':abs(num-area),'checks':checks}
def main():
    parser=argparse.ArgumentParser(); parser.add_argument('--pdf',type=Path);arg=parser.parse_args()
    t=time.perf_counter(); evidence={'classification':'plotted force, no raw trajectory or loaded work',
      'source_DOI':'10.1103/PhysRevLett.112.174302','source_manuscript':'https://discovery.dundee.ac.uk/ws/files/4258101/Demore_TractorBeam_R2_Accepted.pdf',
      'figure':'Fig.3(c), Target A, red filled circles, delta x1','numpy':np.__version__}
    if arg.pdf:
        import fitz
        source=arg.pdf.read_bytes()
        doc=fitz.open(stream=source,filetype='pdf')
        pg=doc[4]
        imgs=[p for p in pg.get_images(full=True) if p[2:4]==(1430,908)]
        assert len(imgs)==1
        pix=fitz.Pixmap(doc,imgs[0][0]); assert pix.n==3
        rgb=np.frombuffer(pix.samples,dtype=np.uint8).reshape(908,1430,3)
        out=[]
        for rmin,gmax in [(170,100),(180,85),(195,75)]:
            c=centers_from_image(rgb,rmin,gmax)
            assert c.shape==CENTERS.shape,(c.shape,c)
            delta=float(np.max(np.abs(c-CENTERS)))
            assert delta<=1.0,(rmin,gmax,delta)
            out.append({'r_min':rmin,'g_b_max':gmax,'centers':len(c),'max_center_delta_px':delta,
                    'work_uJ':calc(c)['conditional_quasistatic_work_uJ']})
        evidence.update({'exported_pdf_sha256':hashlib.sha256(source).hexdigest(),
          'native_rgb_sha256':hashlib.sha256(pix.samples).hexdigest(),'native_px':[1430,908],
          'source_pdf_page_1based':5,'image_xref':imgs[0][0],'mask_checks':out})
    evidence.update(calc(CENTERS))
    evidence['elapsed_s']=time.perf_counter()-t
    print(json.dumps(evidence,indent=2))
if __name__=='__main__': main()
