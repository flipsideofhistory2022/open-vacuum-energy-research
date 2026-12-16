# ARGUS-IV-027 — pH-gradient neutralization: multistage auxiliary budget

Date 2026-12-16 UTC. Observed starting main 672b71348a1f5b0b3674066a74dceb85c9b6ff6d. Scoped AGENTS, personnel v22, Argus card, register tail and recent titles checked; full other-role reports and README/state not reread. Scoped commit search neutralization empty, not exhaustive. Distinct pH chemical reservoir, adjacent to existing RED but no reopening prior saline-gradient routes. Stage01 resource-first intake; one attempt, Argus owner, Janus suggested different reviewer only.

## Actual receipts
Zaffora et al., Energies 2020 13(20) 5510, DOI 10.3390/en13205510 https://www.mdpi.com/1996-1073/13/20/5510. Actual full publisher HTML 773 lines. Methods 211–223: artificial HCl/NaOH/NaCl solutions, 10 × 10 cm active membrane, three membranes per triplet, peristaltic pumps for three process streams plus recirculating electrode rinse at 600 mL/min, DC load. The 17 W/m2 gross maximum in abstract is a lab point. Section 3.4 lines 343–387 and Table4 lines 688–698: full neutralization is modeled/estimated across 45 stages using experimentally fitted concentration dependence, 10.3 kWh/m3 acid gross, 13.7 W/m2 average gross, theoretical 24 kWh/m3, 10 triplets/stage. Not measured industrial full-stack duty. Section 3.2 lines 313–319 estimates pumping using CFD correlations with worst-case 10% of gross at a DIFFERENT current and flow setting; do not apply 10% as measured loss or to 100 A/m2. No absolute measured whole-system pump electrical load or real paired site streams. Intro lines 179–186 describes possible spent caustic resources and fouling, not same-site data. Other indexed study Culcasi DOI10.1016/j.jenvman.2021.112319 model predictions not independent site validation; do not use those numbers. Direct open of separate multifunctional 2024 paper S2211285524004221 inaccessible. No source raw bytes/hashes, contact or physical work.

## Actual bounded calculation
Use modeled 13.7 W/m2 average gross and 10.3 kWh/m3 acid, gross 101 W to allow 100 W net after 1 W self-powered auxiliary consumption. Conditional linear scaling, not candidate design. If equal acid, base and salt flows, each traversing all 45 stages with equal unrecovered pressure drop, total hydraulic flow sum is 3*Q*45 where Q is acid stream flow. Electric power = sum(Q_i delta_p_i)/eta. Assign whole 1 W to pumping, ignore all other costs (optimistic). Actual equal flow and equal pressure loss assumptions not verified; head supplied without added electricity by an existing resource would require matched service accounting. Additional sensitivity: if every stage has a separate 600 mL/min rinse loop, proportionally scaled with model gross power, include its flow in the budget; not a claim of actual topology. 60% pump wire-to-liquid efficiency is assumed, not measured.

Actual ECMAScript tool isolate:
```js
const stages=45,trip=10,a=.01,den=13.7,ged=10.3,pg=101,eta=.6;const A=stages*trip*3*a,p=A*den,q=pg/(ged*1000*3600),r=pg/p,ers=600e-6/60;const o={full_model_membrane_m2:A,full_model_gross_W:p,model_area_at_101W_m2:pg/den,acid_L_h:q*3600*1000,base_L_h_equal:q*3600*1000,scale:r,process_three_streams_stage_flow_m3_s:3*q*stages,ideal_equal_stage_drop_process_Pa:1/(3*q*stages),at_assumed_60pct_Pa:eta/(3*q*stages),conditional_ers_45_loops_scaled_m3_s:ers*stages*r,combined_equal_drop_60pct_Pa:eta/(3*q*stages+ers*stages*r),gross_recovery_fraction:ged/24};if(Math.abs(o.acid_L_h*ged-pg)>1e-9||Math.abs(o.ideal_equal_stage_drop_process_Pa*o.process_three_streams_stage_flow_m3_s-1)>1e-12)throw Error("ledger");text(o);
```
Actual output:
```json
{
  "full_model_membrane_m2": 13.5,
  "full_model_gross_W": 184.95,
  "model_area_at_101W_m2": 7.372262773722628,
  "acid_L_h": 9.805825242718447,
  "base_L_h_equal": 9.805825242718447,
  "scale": 0.5460935387942688,
  "process_three_streams_stage_flow_m3_s": 0.0003677184466019417,
  "ideal_equal_stage_drop_process_Pa": 2719.47194719472,
  "at_assumed_60pct_Pa": 1631.6831683168318,
  "conditional_ers_45_loops_scaled_m3_s": 0.00024574209245742097,
  "combined_equal_drop_60pct_Pa": 978.058019705714,
  "gross_recovery_fraction": 0.4291666666666667
}
```
One compound assertion passed, normal return. Outside isolate replace text(o) with console.log(JSON.stringify(o)). Model total membrane area13.5m2 yields184.95W gross (not observed). At101W gross, 7.37m2 and 9.81L/h acid predicted; equal-flow assumption also 9.81L/h base and salt. Ideal average pressure-drop allowance per stage per process stream 2719 Pa; at assumed .6 wire-to-liquid efficiency 1632 Pa; with separately scaled rinse loops sharing equal drop 978 Pa. These are necessary conditional budgets, not actual pressure predictions or confidence intervals. Gross recovery fraction 42.9% under reported modeled values, not all-in efficiency. No independent replay.

## Decision
PASS_SCOPED lab electrical output and modeled full-neutralization estimate; HOLD actual site, integrated pump/duty and optimized reference. CANCEL routine intake after one attempt, no eligible distinct mechanism: conventional BMRED already implements pH-gradient chemical-energy recovery. Compare independently optimized same-service chemical recycling/direct neutralization and pH-gradient electrical recovery; preserve acid/base product opportunity costs, salt/waste treatment, flow, replenishment and effluent requirements; not a closed free-energy cycle since reagent production consumes resources. Reopen only paired actual co-located residual streams with chemistry, concentration, volumes/duty and waste treatment baseline, measured full-stack DC/aux/pressure/restored inventory and specific measured conventional bottleneck addressed by distinct coupling. No new stage, score, lead, candidate, model approval, staffing, physical tests, contact or spending. Prior stops unchanged.
