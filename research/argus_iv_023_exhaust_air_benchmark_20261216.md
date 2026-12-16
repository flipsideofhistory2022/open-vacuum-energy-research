# ARGUS-IV-023 — cooling tower exhaust recovery, signed service boundary

2026-12-16 UTC. Observed starting main ae0b886fe78cd2e71c9b6cc2734069fa1bc4a584 (recent commit listing). Stage01 resource-first only. Owner Argus IV; Janus suggested distinct reviewer, not notified/assigned. One intake attempt. AGENTS, personnel v22, Argus card, register tail, README/state opening and recent commit titles checked. Full other contributors' new reports not reread. Scoped commit search "cooling tower" returned empty; not exhaustive. Existing solar chimney and acoustic branches not reopened.

## Actual source receipts

- Fazlizan et al. (2015), Energies 8, 6566–6584, DOI 10.3390/en8076566, https://www.mdpi.com/1996-1073/8/7/6566. Direct publisher full HTML (497 lines); methodology lines 210–222 records anemometer, fan power analyzer and turbine controller readings. Section 4.2 lines 306–308 describes rectified turbine output dissipated internally in a resistive dump load; coefficient of power calculated from generator power and swept-area velocity convention. Section 4.3–4.4/Table 1 lines 340–391 reports base 683 W fan and 5.23 m/s intake, selected model configuration 652 W and 5.70 m/s, reported 4.5% lower fan input, 11% greater flow, Cp .106; no matched thermal rejection record. Table rounded velocities imply 8.99% increase rather than 11%; do not silently resolve that discrepancy or infer exact uncertainty. Lines 390–391 report actual larger tower outlet velocity approx 13 m/s at diameter 2.4 m and fan motor rating 7.5 kW; two rated 500 W turbine units were expected to yield 1 kW, NOT measured field electrical output. No raw data acquired or independent observation.
- Chong et al. (2013), Applied Energy 112, 568–575, DOI 10.1016/j.apenergy.2013.01.042, https://www.sciencedirect.com/science/article/abs/pii/S0306261913000512. Actual publisher preview HTML (279 lines), abstract lines 49–52: real induced-draft tower field test reported 0.39% increase in fan consumption with turbine and no significant outlet speed difference. No raw trace or full method inspected. Highlights line 60 describes expected 13% recovery. Separate study/configuration, cannot assign its incremental consumption to the 2015 tower as observed. Same research group, not independent replication.

## Decision-changing arithmetic
For any forced-air recovery credited as a byproduct of preexisting cooling, compare total signed power under matched cooling and other services: incremental advantage = delivered electrical output - incremental fan electricity - all other incremental costs. Do not count the turbine dump load as exported useful electricity or the laboratory fan savings as generation. If the fan instead runs solely to supply the harvester, its whole input is an operating cost. Existing mandatory cooling input not automatically an auxiliary; incremental requirements must be counted and direct generation vs avoided consumption separated.

Actual ECMAScript tool isolate invocation (normal return, one compound assertion statement):

```js
const b=683,p=652,v0=5.23,v1=5.70,f=.0039;const o={model_fan_saving_W:b-p,model_fan_saving_fraction:1-p/b,velocity_ratio:v1/v0,fan_energy_per_volume_ratio:(p/v1)/(b/v0),field_baseline_W_at_1W_increment:1/f,illustrative_increment_at_7500W:7500*f};if(Math.abs(o.field_baseline_W_at_1W_increment*f-1)>1e-12||b-p!==31)throw Error("ledger");text(o);
```

Output:
```json
{
  "model_fan_saving_W": 31,
  "model_fan_saving_fraction": 0.0453879941434846,
  "velocity_ratio": 1.0898661567877628,
  "fan_energy_per_volume_ratio": 0.8758983843209782,
  "field_baseline_W_at_1W_increment": 256.4102564102564,
  "illustrative_increment_at_7500W": 29.25
}
```

Outside isolate replace text(o) with console.log(JSON.stringify(o)). Fan saving point estimate 31 W, 4.54%, under different model airflow, no useful generation implied. The ratio of fan electrical energy per unit intake volume is 0.876 conditional on same intake area and rounded tabulated velocities; it is not efficiency at matched cooling duty. If the field increase fraction .0039 held in a given duty and all auxiliary budget were available to this increase, 1 W requires baseline fan power <=256.41 W. At a hypothetical actual 7500 W baseline, increase would be 29.25 W. This last number is purely cross-study sensitivity, NOT measured at the larger tower or universal bound; motor rating is not actual draw. Cannot join field increase with estimated generation. No uncertainty propagation possible from preview; not independent replay or physical validation.

## Disposition
PASS_SCOPED measured lab fan draw and reported separate field result; HOLD matched cooling and net delivery; CANCEL routine intake, zero remaining attempts absent exact reopening evidence. Existing direct exhaust turbine recovery and fan/duct optimization are the reference family: compare independent optimized variable-speed fan/low-loss diffuser and electrically loaded recovery turbine at equal heat rejection, condenser conditions, water service, flow and duty; do not assume the unmodified tower strongest reference. Source is upstream fan energy plus any separately quantified ambient contribution; no equilibrium vacuum claim. No distinct coupling admitted; no eligible nomination or physical release. Reopen only actual same-tower synchronized thermal duty, fan/controller/load/auxiliary and environmental records, and documented residual loss after optimized fan/duct and existing turbine alternative with distinct mechanism addressing it. TGT100 unchanged; no stage, lead, staff, score, contact, physical work, model authorization or spending.
