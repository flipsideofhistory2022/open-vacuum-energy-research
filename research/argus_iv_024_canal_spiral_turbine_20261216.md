# ARGUS-IV-024 — field canal spiral turbine and duty-cycle admission

Date 2026-12-16 UTC. Observed main start 6a6edd44ca386ed6ba36dbffc4d2e0c80bac9a62. Scoped AGENTS, personnel v22, Argus card, Breakthrough register tail and recent commit titles checked; README/state and full recent other-role notes not reread in this turn. Commit searches "hydrokinetic" and "irrigation canal" empty, not exhaustive. This is open-channel current resource, not reopening PRV pressure or previous vibration branches. Stage01 only, one attempt, Argus owner and distinct suggested Janus reviewer (not assigned/not notified).

## Actual evidence receipts
- Primary publisher full HTML: Wiroon et al., Energies 2023 16(5) 2267, DOI 10.3390/en16052267, https://www.mdpi.com/1996-1073/16/5/2267 (405 lines). Section 3 lines 166–169: Baan Kota irrigation canal, Thailand, 0.8–1.2 m/s and 2.10–3.15 m3/s; 15-inch turbines on 200 W rated generator. Sections 4 and 5, Table 5 lines 356–367, 225–227: at 1.2 m/s, 21-degree spiral on nozzle/diffuser assembly 67.63 W reported electrical, same assembly 3-blade 7.15 W, same spiral diffuser-only 28.43 W. Separate operation at 1.5 m/s reached up to 129.2 W. Reported maximum, no representative distribution or trace. Section 6 lines 236–251 posits 1.5 m/s, 24h operation and 0.8 plant factor for economic analysis, not measured. Table 3 lines 332–337 specifies 12 VAC three-phase generator; eqs 7–8 lines 148–165 use E*I, no raw electrical waveforms or verified power-factor/rectified load boundary. HTML finds resistor, rectifier, multimeter returned no matching text; not proof none used. Table 6 line 374 instead associates 67.63 W with 1.45 m/s and area .16 m2; retain inconsistent velocity labels and do not treat a rotor-area kinetic estimate as a matched efficiency. Table 4 lines 339–352 has ambiguous torque scaling header; prose lines 199–205 reports peak 284 Nm and table 108 rpm. No synchronized torque-load tracing or raw data; section 279–281 data availability not applicable. No original raw data or file hash.
- Independent government-funded DOE/Sandia report, actual PDF text extraction (1217 lines), https://www.energy.gov/sites/default/files/2017/04/f34/Assessing-Testing-Hydrokinetic-Turbine-Performance-Effects.pdf#page=22, lines 648–658 and Fig.6: Roza Main Canal, 25 kW rated vertical-axis turbine; field upstream water level changes approximately 3 cm at 50 m and 2 cm at 700 m. Distinct site/device, no measured Thai head penalty. Reports possible nonlocal hydraulic effect, not actual displaced upstream/downstream generation on Thai site. No raw trace or raw bytes acquired. No contact.

## Executed bounded arithmetic
Assume reported electrical points are real usable terminal power (not established), lossless delivery/storage, and average auxiliary cost 1 W. For high output H during fraction f and zero else, fH−1 >=100; for low output L otherwise, fH+(1−f)L−1 >=100. If auxiliary draw is zero, duty thresholds are slightly lower. This is necessary conditional arithmetic, not actual duty, model contract or candidate development.

Actual ECMAScript tool isolate:
```js
const lo=67.63,hi=129.2,blade=7.15,diffuser=28.43,target=100,aux=1;const r={same_attachment_ratio:lo/blade,nozzle_gain:lo-diffuser,nozzle_ratio:lo/diffuser,peak_only_min_duty:(target+aux)/hi,two_state_min_high_duty:(target+aux-lo)/(hi-lo),conditional_80pct_net_W:.8*hi-aux,peak_ratio:hi/lo,cubic_velocity_ratio:(1.5/1.2)**3,reported_peak_torque_times_speed_W:284*108*2*Math.PI/60};if(Math.abs(r.peak_only_min_duty*hi-aux-target)>1e-10||Math.abs(r.two_state_min_high_duty*hi+(1-r.two_state_min_high_duty)*lo-aux-target)>1e-10)throw Error('duty balance');text(r);
```
Actual result:
```json
{
  "same_attachment_ratio": 9.458741258741258,
  "nozzle_gain": 39.199999999999996,
  "nozzle_ratio": 2.378825184664087,
  "peak_only_min_duty": 0.781733746130031,
  "two_state_min_high_duty": 0.5419847328244276,
  "conditional_80pct_net_W": 102.36,
  "peak_ratio": 1.9103947952092266,
  "cubic_velocity_ratio": 1.953125,
  "reported_peak_torque_times_speed_W": 3211.9643290302047
}
```
One compound assertion statement passed, normal completion. Reproduce outside isolate by replacing text(r) with console.log(JSON.stringify(r)). A 9.46x point advantage over the tested three-blade control is not advantage over strongest optimized comparator; the same spiral/nozzle configuration gains 39.2 W over diffuser-only. Under deliberately optimistic zero-output-off assumption, 78.17% time at 129.2 W with mean 1 W auxiliary is necessary for 100 W mean delivered. With 67.63 W at all other times, require 54.20% at high output. Applying assumed economic plant factor .8 to high point gives conditional 102.36 W net before uncounted losses, NOT measured annual average. Ratio 1.910 measured-point arithmetic vs 1.953 cubic velocity scaling is not evidence of calibrated power law; source velocity inconsistency remains. Multiplying reported peak torque by listed speed gives 3.212 kW IF co-temporal, far higher than reported 67.63 W electrical and rated 200 W; torque units/measurement state and power accounting require clarification. No efficiency inferred from disparate peaks.

## Disposition
PASS_SCOPED paper reports >100 W peak field electrical point and same-fixture comparison; HOLD real useful load, all auxiliaries/restored duty and strongest comparator advantage. Candidate class is conventional hydropower, not a distinct coupling. Do not discredit the result because of missing data; do not certify TGT100. Optimized open-channel axial-flow/diffuser or appropriate other current turbine matched swept/capture footprint, channel flow/head, blockage, upstream and downstream water delivery, sediment/debris and existing hydro service is reference, not constrained by 1 W. CANCEL routine intake after one attempt; NO ELIGIBLE. Exact reopening evidence: actual time-aligned true-power/load and auxiliary traces, flow and head boundaries, seasonal availability and service including upstream/downstream effects, torque unit/calibration, and matched optimized reference with demonstrated residual weakness plus distinct mechanism. No independent replay, new slot, lead/stage/score/model approval, contact, physical work, staffing or spending. Previous stops remain intact.
