#!/usr/bin/env python3
"""MNEMOSYNE-VI-014. Reproduce Figure 3(a) high-inversion 100 us evidence.
Usage: python model.py 1811.02917v3.pdf > result.json
Requires PyMuPDF, Pillow, NumPy, SciPy. No source figure redistributed.
"""
from pathlib import Path
import hashlib, io, json, sys
import fitz
from PIL import Image
import numpy as np
from scipy.ndimage import label,find_objects

src=Path(sys.argv[1]); doc=fitz.open(src)
assert len(doc)==13 and 'arXiv:1811.02917v3' in doc[0].get_text()
page=doc[3]
assert 'Figure 3.' in page.get_text()
candidates=[ref for ref,*_ in page.get_images() if
            doc.extract_image(ref)['width']==1970 and
            doc.extract_image(ref)['height']==1661]
assert len(candidates)==1
img=doc.extract_image(candidates[0])
pix=np.array(Image.open(io.BytesIO(img['image'])).convert('RGB'))
assert pix.shape==(1661,1970,3)

def groups(n):
    return np.split(n,np.where(np.diff(n)>1)[0]+1)

def analyze(threshold):
    mask=pix.max(axis=2)<threshold
    # longest horizontal and vertical strokes are plot borders, not ticks.
    hg=groups(np.flatnonzero(mask[:,380:1860].sum(axis=1)>1450))
    vg=groups(np.flatnonzero(mask[192:1296,:].sum(axis=0)>1080))
    assert len(hg)==len(vg)==2
    top,bot=[g.mean() for g in hg]
    left,right=[g.mean() for g in vg]
    p=lambda x: .5+.5*(x-left)/(right-left)
    eta=lambda y: .7-.5*(y-top)/(bot-top)
    # High inversion and black-only region, chosen to separate 100-us
    # caps/dots from the black dashed theory line and coloured series.
    x0,y0,x1,y1=1345,275,1860,625
    lab,n=label(mask[y0:y1,x0:x1],structure=np.ones((3,3)))
    markers,dashes=[],[]
    for j,s in enumerate(find_objects(lab),1):
        if s is None: continue
        sy,sx=s; w=sx.stop-sx.start; h=sy.stop-sy.start
        if w<10 or h<6: continue
        b=[sx.start+x0,sx.stop-1+x0,sy.start+y0,sy.stop-1+y0]
        cx=(b[0]+b[1])/2; cy=(b[2]+b[3])/2
        yy,xx=np.nonzero(lab[s]==j)
        if 24<=w<=28 and 15<=h<=32:
            # Bbox midpoint approximates symmetric error-bar/marker center.
            # Compare to foreground centroid; disagreement would flag selection.
            assert abs(cy-(y0+sy.start+yy.mean()))<1.5
            if p(cx)>=.85:
                markers.append((cx,cy,b))
        elif 29<=w<=35 and 15<=h<=27:
            dashes.append((x0+sx.start+xx.mean(),y0+sy.start+yy.mean(),b))
    markers.sort(); dashes.sort()
    assert len(markers)==8 and len(dashes)>=10
    xd=np.array([x for x,y,b in dashes]); yd=np.array([y for x,y,b in dashes])
    assert np.all(np.diff(xd)>0) and np.all(np.diff(yd)<0)
    out=[]
    otto=1-2/3.6
    for x,y,b in markers:
        assert xd[0]<x<xd[-1]
        k=np.searchsorted(xd,x)
        # Central dashed curve linear interpolation of centroid points, not
        # interpolation of the experimental markers or source raw data.
        pred=eta(np.interp(x,xd,yd))
        # A monotone local curve envelope uses extreme vertical coordinates
        # of the two bracketing full dash components (conservative).
        d1,d2=dashes[k-1][2],dashes[k][2]
        upper=eta(min(d1[2],d2[2]))
        lower=eta(b[3]); upper_bar=eta(b[2])
        # Deliberate ±2px widening on both measured and comparator coordinates.
        # This is digitization robustness, not empirical error/covariance.
        two_px=2*.5/(bot-top)
        out.append(dict(population=float(p(x)), plotted_eta=float(eta(y)),
            bar_lower=float(lower),bar_upper=float(upper_bar),
            dashed_theory_center=float(pred),dashed_local_upper_envelope=float(upper),
            center_minus_theory_pp=float(100*(eta(y)-pred)),
            lower_bar_minus_benchmark_pp=float(100*(lower-otto)),
            lower_bar_minus_theory_upper_pp=float(100*(lower-upper)),
            two_px_widened_bar_minus_theory_upper_pp=float(100*(lower-upper-2*two_px)),
            native_bbox=b))
    return dict(threshold=threshold,axis_pixels=dict(left=left,right=right,top=top,bottom=bot),
        otto_exact=otto,points=out,
        n_bars_above_otto=sum(o['bar_lower']>otto for o in out),
        n_bars_above_monotone_theory_envelope=sum(o['lower_bar_minus_theory_upper_pp']>0 for o in out),
        n_above_widened_theory_envelope=sum(o['two_px_widened_bar_minus_theory_upper_pp']>0 for o in out),
        min_bar_margin_otto_pp=min(o['lower_bar_minus_benchmark_pp'] for o in out),
        mean_center_minus_theory_pp=float(np.mean([o['center_minus_theory_pp'] for o in out])),
        max_center_eta=max(o['plotted_eta'] for o in out))

base=analyze(85)
checks=[analyze(t) for t in [55,115]]
assert base['n_bars_above_otto']==8
assert all(k['n_bars_above_otto']==8 for k in checks)
res=dict(source=dict(arxiv='1811.02917v3',doi='10.1103/PhysRevLett.122.240602',pdf_sha256=hashlib.sha256(src.read_bytes()).hexdigest(),
             page=4,panel='Figure 3(a)',image_xref=candidates[0],image_sha256=hashlib.sha256(img['image']).hexdigest(),size_px=[1970,1661]),
         scope='Only black 100 microsecond points with plotted hot excited-state population >=0.85; no cross-series pairing.',
         base=base,threshold_sensitivity=[{k:v for k,v in r.items() if k!='points'} for r in checks],
         limitation='Error-bar geometry not confidence intervals; raw covariance, preparation cost, synchronized delivered load and full cycle duty unavailable.')
print(json.dumps(res,indent=2,allow_nan=False))
