#!/usr/bin/env python3
"""MNEMOSYNE-VI-009: archive-based KSE model/terminal-power qualification.
Run: python models/mnemosyne_vi_009_graphene_kse_20270101.py <input-directory>
Requires numpy and scipy. Inputs: two unmodified Zenodo 7104630 v1 TXT files.
"""
import csv, hashlib, json, pathlib, sys
import numpy as np
import scipy
from scipy.optimize import least_squares

E=1.602176634e-19
H=6.62607015e-34
C=16*E**2/H
SPEC={
    "AuS2":("Data_Au_S2_IV_G.txt","3bf3c44a8fb49fd9065d0a18c272dd8d",374799),
    "GrS3":("Data_Graphite_S3_IV_G.txt","66ed0e90c9840720a22953a1c98b0f0a",150483)
}
folder=pathlib.Path(sys.argv[1])
archive={}
tables={}
for sample,(name,md5,size) in SPEC.items():
    b=(folder/name).read_bytes()
    assert len(b)==size and hashlib.md5(b).hexdigest()==md5
    rows=[r for r in csv.reader(b.decode().splitlines()) if r]
    assert all(len(r)==len(rows[0]) for r in rows)
    tables[sample]=rows
    archive[sample]={"filename":name,"bytes":len(b),"md5":md5,"sha256":hashlib.sha256(b).hexdigest(),
                     "nonblank_data_rows":len(rows)-1,"columns":len(rows[0]),"gate_groups":len(rows[0])//4}

def trace(sample,vg,low,high):
    rows=tables[sample]; key=str(float(vg))
    names=[f"Vch(Vg={key})",f"Ids(Vg={key})",f"Vch/Vg(Vg={key})",f"gds(Vg={key})"]
    j=rows[0].index(names[0])
    assert rows[0][j:j+4]==names
    a=np.array([[float(x) for x in row[j:j+4]] for row in rows[1:]])
    padded=np.all(a==0,axis=1)
    a=a[~padded]
    assert np.isfinite(a).all()
    assert np.allclose(a[:,0]/vg,a[:,2],rtol=1e-12,atol=1e-12)
    a=a[(a[:,2]>=low)&(a[:,2]<=high)]
    assert len(a)>8 and np.all(np.diff(a[:,0])>0)
    return a,int(padded.sum())

def pair_G(v,vs,full):
    z=np.pi*vs/v
    p=np.exp(-z)
    return C*((z*p/(1-p)-np.log1p(-p)) if full else (1+z)*p)
def pair_I(v,vs,full):
    p=np.exp(-np.pi*vs/v)
    return C*v*(-np.log1p(-p) if full else p)
def rmse(a):return float(np.sqrt(np.mean(a*a)))
def stats(a):
    v,i,ratio,g=a.T
    p=v*i
    integ=float(np.trapezoid(g,v))
    delta=float(i[-1]-i[0])
    return {"N":len(a),"channel_voltage_V":[float(v[0]),float(v[-1])],
            "current_A":[float(i[0]),float(i[-1])],
            "channel_absorbed_power_W":[float(p.min()),float(p.max())],
            "negative_channel_power_points":int(np.sum(p<0)),
            "delta_current_A":delta,"integral_reported_g_dV_A":integ,
            "conductance_integral_minus_delta_I_A":integ-delta}

g,pad=trace("GrS3",3,1.1,1.7)
v,i,ratio,obs=g.T
gr={"gate_V":3,"normalized_bias_window":[1.1,1.7],"zero_padding_rows_excluded":pad,
    "published_Vs_V":4.2,"channel":stats(g),"fixed_parameter_models":{},"same_parameter_count_reoptimized":{}}
for name,full in [("full",True),("first_term",False)]:
    pred=pair_G(v,4.2,full)
    gr["fixed_parameter_models"][name]={"RMSE_S":rmse(pred-obs),"mean_residual_S":float(np.mean(pred-obs)),
        "integrated_model_delta_I_A":float(pair_I(v[-1],4.2,full)-pair_I(v[0],4.2,full))}
    train=np.arange(len(v))%3!=0
    fit=least_squares(lambda x:(pair_G(v,x[0],full)-obs)[train]*1e3,[4.2],bounds=([.3],[9]),
        ftol=1e-12,gtol=1e-12,xtol=1e-12)
    err=pair_G(v,fit.x[0],full)-obs
    gr["same_parameter_count_reoptimized"][name]={"Vs_V":float(fit.x[0]),"train_RMSE_S":rmse(err[train]),"heldout_RMSE_S":rmse(err[~train]),"success":bool(fit.success)}

def au_fit(v,obs,vg,train,kind):
    lower=np.array([.05*vg,0,.02*vg]);upper=np.array([3*vg,.1,2*vg])
    def prediction(z):
        single=z[1]*np.exp(-v/z[2])
        if kind=="exponential_only":return single
        return single+pair_G(v,z[0],kind=="full")
    # Same source-form nuisance parameters and bounds for the two 3-parameter fits.
    fits=[]
    for vs0 in [.2,.5,1.0,2.0]:
        for t0 in [.08,.2,.6]:
            x0=[vs0*vg,.01,t0*vg]
            fit=least_squares(lambda z:(prediction(z)-obs)[train]*1e3,x0,bounds=(lower,upper),
                ftol=1e-12,gtol=1e-12,xtol=1e-12,max_nfev=5000)
            fits.append(fit)
    fit=min(fits,key=lambda f:f.cost);err=prediction(fit.x)-obs
    return {"Vs_V":float(fit.x[0]),"G0_exponential_S":float(fit.x[1]),"Vsat_V":float(fit.x[2]),
            "train_RMSE_S":rmse(err[train]),"heldout_RMSE_S":rmse(err[~train]),"success":bool(fit.success),
            "starts":len(fits),"bound_active":fit.active_mask.tolist()}

au=[]
for vg in [1.4,2.2]:
    for low,high in [(.5,1.7),(.6,1.6)]:
        a,pad=trace("AuS2",vg,low,high);v,i,ratio,obs=a.T
        p={"gate_V":vg,"normalized_bias_window":[low,high],"zero_padding_rows_excluded":pad,"channel":stats(a),"splits":[]}
        for shift in range(3):
            train=np.arange(len(v))%3!=shift
            p["splits"].append({"heldout_index_mod3":shift,"train_N":int(train.sum()),"heldout_N":int((~train).sum()),
                                 "full":au_fit(v,obs,vg,train,"full"),"first_term":au_fit(v,obs,vg,train,"first_term")})
        au.append(p)
# Derivative check (independent analytic identity); high-bias 1D contrast.
x=np.array([.7,1,1.5,2,3,4])
contrast=[]
for V in x:
    for full in [True,False]:
        deriv=(pair_I(V+1e-5,1,full)-pair_I(V-1e-5,1,full))/2e-5
        assert abs(deriv/pair_G(V,1,full)-1)<2e-8
    contrast.append({"V_over_Vs":float(V),"full_G_S":float(pair_G(V,1,True)),
                     "first_G_S":float(pair_G(V,1,False)),
                     "full_over_first_G":float(pair_G(V,1,True)/pair_G(V,1,False)),
                     "full_over_first_I":float(pair_I(V,1,True)/pair_I(V,1,False))})
assert gr["channel"]["negative_channel_power_points"]==0
assert all(a["channel"]["negative_channel_power_points"]==0 for a in au)
assert abs(gr["channel"]["conductance_integral_minus_delta_I_A"])<1e-6
wins=sum(s["full"]["heldout_RMSE_S"]<s["first_term"]["heldout_RMSE_S"] for a in au for s in a["splits"])
out={"archive_doi":"10.5281/zenodo.7104630","archive":archive,
     "runtime":{"python":sys.version.split()[0],"numpy":np.__version__,"scipy":scipy.__version__},
     "GrS3":gr,"AuS2":au,"full_heldout_win_count":wins,"total_splits":12,
     "published_affine_intercept_S":1.20*4*E**2/H,"full_first_contrast":contrast,
     "controls":"Digest/header/padding/ratio/voltage-order tests; six analytic derivative checks per model; signed Vch*Ids positive in selected windows. Same data-derived g and I are not independent sensors. Interleaved holdouts correlated, not independent replication. No matched magnetic-field equal-energy or source work measurements."}
print(json.dumps(out,indent=2,allow_nan=False))
