#!/usr/bin/env python3
"""MNEMOSYNE-VI-015: digitize Fig 2/3 of arXiv:1505.02622v2.
Usage: python model.py 1505.02622v2.pdf > result.json
Dependencies: PyMuPDF, NumPy. No source figure redistribution.
"""
from pathlib import Path
import sys,hashlib,json
import fitz,numpy as np

src=Path(sys.argv[1]); doc=fitz.open(src)
assert len(doc)==6 and '1505.02622v2' in doc[0].get_text()
red=(1.,0.,0.);black=(0.,0.,0.)
def coords(draw,xb,yb,mi,bi,ny=3):
    xt=[draw[xb+2*j] for j in range(6)]
    yt=[draw[yb+2*j] for j in range(ny)]
    assert all(d['type']=='s' and d['color']==black for d in xt+yt)
    x=np.array([d['rect'].x0 for d in xt]); y=np.array([d['rect'].y0 for d in yt])
    xl=np.linspace(0,1,6); yl=np.linspace(0,1,ny)
    a,b=np.polyfit(x,xl,1); c,e=np.polyfit(y,yl,1)
    assert max(abs(a*x+b-xl))<.0005 and max(abs(c*y+e-yl))<.0005
    vals=[]
    for j in range(7):
        md=draw[mi+j]; bd,cap1,cap2=draw[bi+3*j:bi+3*j+3]
        assert md['type']=='f' and md['fill']==red and len(md['items'])==4
        assert all(t[0]=='c' for t in md['items'])
        assert all(d['type']=='s' and d['color']==red and len(d['items'])==1
                   for d in [bd,cap1,cap2])
        m,bar=md['rect'],bd['rect']
        xc=(m.x0+m.x1)/2;yc=(m.y0+m.y1)/2
        assert abs(xc-bar.x0)<.002 and abs(yc-(bar.y0+bar.y1)/2)<.04
        assert abs(cap1['rect'].y0-bar.y0)<.002 and abs(cap2['rect'].y0-bar.y1)<.002
        vals.append([a*xc+b,c*yc+e,c*bar.y1+e,c*bar.y0+e])
    return np.array(vals)
p=doc[2].get_drawings()
assert len([d for d in p if d['type']=='f' and d['fill']==red])==64 # 63 + legend
rows=np.array([coords(p,7+64*i,19+64*i,56+64*i,35+64*i) for i in range(9)]).transpose(1,0,2)
p3=doc[3].get_drawings()
assert len([d for d in p3 if d['type']=='f' and d['fill']==red])==8 # 7 + legend
fig3=coords(p3,12,24,67,46,6)
# FIG.1 maps I2=Bob inconclusive, I3=Bob minus, I4=Bob plus.
# Columns: Charlie plus, minus, inconclusive. FIG.2 is minus input only.
# Four disjoint groups for correct-answer indicators: both, Bob only,
# Charlie only, neither. 'Neither' may include wrong outcomes.
groups=[[4],[3,5],[1,7],[0,2,6,8]]
wrong=[0,3,6,7,8]  # Charlie plus OR Bob plus, counted once
vals=[]
for j,s in enumerate([0.,.1,.3,.5,.7,.9,1.]):
    assert max(abs(rows[j,:,0]-s))<.0005 and abs(fig3[j,0]-s)<.0005
    z=rows[j,:,1]; total=float(z.sum())
    assert .995<total<1.005 and min(z)>=0
    t=z/total; q=np.array([t[g].sum() for g in groups])
    assert abs(q.sum()-1)<1e-12
    J,Bonly,Conly,neither=q
    B=J+Bonly; C=J+Conly
    cov=J-B*C
    assert abs(cov-(J*neither-Bonly*Conly))<1e-12
    # Rectangular enclosure of visible FIG.2 bar endpoints, widened by
    # one ~0.0007 vector coordinate step in probability. No joint CI.
    lo=np.maximum(rows[j,:,2]-.0007,0)
    hi=np.minimum(rows[j,:,3]+.0007,1)
    L=np.array([lo[g].sum() for g in groups])
    U=np.array([hi[g].sum() for g in groups])
    det_bounds=[L[0]*L[3]-U[1]*U[2],U[0]*U[3]-L[1]*L[2]]
    # sign preserved by normalization squared; use unnormalized bounds.
    wrong_lower=lo[wrong].sum()
    wrong_upper=hi[wrong].sum()
    nonwrong=[i for i in range(9) if i not in wrong]
    wrong_box=[wrong_lower/(wrong_lower+hi[nonwrong].sum()),
               wrong_upper/(wrong_upper+lo[nonwrong].sum())]
    ideal=(1-np.sqrt(s))**2
    a,b,c=fig3[j,1:]
    vals.append(dict(s=s,fig2_raw_probability_sum=total,fig2_minus_raw=z.reshape(3,3).tolist(),
           fig2_minus_bar_lower=rows[j,:,2].reshape(3,3).tolist(),
           fig2_minus_bar_upper=rows[j,:,3].reshape(3,3).tolist(),
           normalized_correct_both=float(J),normalized_correct_bob_only=float(Bonly),
           normalized_correct_charlie_only=float(Conly),normalized_neither_correct=float(neither),
           normalized_bob_correct=float(B),normalized_charlie_correct=float(C),
           normalized_at_least_one_correct=float(B+C-J),normalized_any_wrong_label=float(t[wrong].sum()),
           independent_correct_product=float(B*C),correct_indicator_covariance=float(cov),
           unnormalized_determinant_bar_box=[float(v) for v in det_bounds],
           normalized_any_wrong_bar_box=[float(v) for v in wrong_box],
           fig3_both_labels_average=float(a),fig3_visible_bar=[float(b),float(c)],
           eq3_ideal=float(ideal),fig3_minus_ideal=float(a-ideal),
           ideal_within_fig3_bar_widened_0007=bool(b-.0007<=ideal<=c+.0007),
           conditional_implied_plus_joint_if_equal_weight_and_aligned=float(2*a-z[4])))
assert all(v['normalized_any_wrong_bar_box'][0]>0 for v in vals)
assert all(v['unnormalized_determinant_bar_box'][0]<=0<=v['unnormalized_determinant_bar_box'][1] for v in vals)
res=dict(source=dict(arxiv='1505.02622v2',doi='10.1103/PhysRevA.94.042309',
        pdf_sha256=hashlib.sha256(src.read_bytes()).hexdigest(),pages=[2,3,4]),
        counts={'fig2_minus_markers':63,'fig3_averaged_markers':7},
        mapping={'rows':['Bob inconclusive','Bob minus','Bob plus'],
                 'columns':['Charlie plus','Charlie minus','Charlie inconclusive']},
        scope='Figure 2 probabilities conditioned on prepared minus state and registered detections; Figure 3 label average. Aggregate not raw per-trigger counts.',
        data=vals,
        findings={'raw_probability_sum_range':[min(v['fig2_raw_probability_sum'] for v in vals),max(v['fig2_raw_probability_sum'] for v in vals)],
                  'fig2_wrong_box_positive_count':sum(v['normalized_any_wrong_bar_box'][0]>0 for v in vals),
                  'fig2_covariance_sign_uncertain_count':sum(v['unnormalized_determinant_bar_box'][0]<=0<=v['unnormalized_determinant_bar_box'][1] for v in vals),
                  'fig3_ideal_inside_widened_visible_bar_count':sum(v['ideal_within_fig3_bar_widened_0007'] for v in vals)},
        limitation='FIG.2 bars run SD per source; FIG.3 exact coverage not independently specified. Rectangular bar sensitivity is not CI or hypothesis test. Imperfect protocol, no measured tag-return fidelity, absolute photon throughput, useful energy or full resource restoration.')
print(json.dumps(res,indent=2,allow_nan=False))
