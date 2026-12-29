"""Conditional equal-service arithmetic; numbers from Söylemez et al. 2022 section 3.3, not generator measurements."""
import json, sys
off, on = 61_700., 53_900. # W, reported mode averages during busiest hours
mt_off, mt_on = 22_800., 17_600.
gross, aux = 100., 1.
gap = off-on
mt_gap = mt_off-mt_on
def advantage(g,a,plant,ref=on):
    return g-a-(plant-ref)
def row(f):
    plant=on+f*gap
    return dict(lost_saving_fraction=f, plant_W=plant, advantage_W=advantage(gross,aux,plant), break_even_gross_W=aux+f*gap)
threshold=(gross-aux)/gap
rows=[row(f) for f in [0., .01,threshold,.05,1.]]
assert abs(gap-7800)<1e-9
assert abs((gap/off)*100-12.641815235008103)<1e-9
assert abs(mt_gap-5200)<1e-9
assert abs(advantage(gross,aux,on+threshold*gap))<1e-9
assert rows[0]["advantage_W"]>0 and rows[-1]["advantage_W"]<0
assert abs(advantage(gap+aux,aux,off))<1e-9
print(json.dumps(dict(python=sys.version.split()[0],input_W=dict(off=off,on=on,mt_off=mt_off,mt_on=mt_on,gross_assumed=gross,aux_assumed=aux),reported_period_gap_W=gap,relative_gap_pct=100*gap/off,mt_gap_W=mt_gap,other_component_gap_W=gap-mt_gap,conditional_equal_service_break_even_gross_W=gap+aux,loss_fraction_threshold=threshold,rows=rows,checks_passed=6), indent=2))
