# ARGUS-IV-030 — Compost fermentation heat: whole-turnover duty and circulation gate
2026-12-16 UTC | observed starting main f4830a10cec7333e15ae600b6bb91ea68e921f83 | Stage01 resource-first intake only. Argus IV owner; Janus suggested independent reviewer, not assigned. AGENTS, PERSONNEL, Argus card, Breakthrough register and latest commits checked. Code searches composting, ECOR-3-Ft, SACS returned no matching paths; fermentation heat hits overlap general thermal/bio research but specific field site not located. Not exhaustive. No reopening earlier low-grade thermal mechanisms.

## Resource and conventional benchmark
Question: can accessible compost exhaust supply 100 W useful continuous cycle-averaged electricity, all conversion electrical demand <=1 W and positive advantage over strongest feasible conventional generator while preserving compost production and ventilation? Organic oxidation is energy source, not vacuum or fuel-free. One source-specific intake, no mechanism selection.
- Primary author conference abstract, Kojima et al. 2015, DOI 10.13031/aim.20152181632, https://elibrary.asabe.org/abstract.asp?aid=45791&redir=&redirType=&t=2 , actual HTML lines 39–41: full-scale suction-aerated composting plant 400 m3 at Tochigi, Japan. Average exhaust gas 64.2 C, agricultural cooling water 16.1 C, heat recovery and binary generator ECOR-3-Ft; stated 5.2 GJ/day exhaust heat ~60 kW and more than 700 W generation; stated approximately 5% conversion but denominator not given in accessible abstract; blowers are part of compost process.
- Same author team's journal abstract 2017, DOI 10.11449/sasj.48.4_225, https://sasj.org/en/journal/abst48.html actual HTML lines 130–139 and Japanese original issue text https://www.jstage.jst.go.jp/browse/sasj/48/4/_contents/-char/ja lines 476–493: farm with 100 milking cows, ~60 C exhaust, better water heating arrangement, >700 W **maximum**, ~60 h generation over 72 h compost turning cycle. Not independent replicate. Direct PDF open attempted but inaccessible, abstract only. No mean electric output, gross/net metering boundary, water flow, differential pressure, ORC feed pump, fan demand, cooling duty, electricity load records, storage, uncertainty or baseline service data. Actual historical site, no current access established.
- Independent compost heat exchanger full paper, DOI 10.3390/en12081583, https://www.mdpi.com/1996-1073/12/8/1583, section 4 HTML lines 338–346: 655 W reported average *thermal* output over 36 d, 15 W circulation pump on 12 h/day, 0.18 kWh/day => 7.5 W calendar-average electricity (pump alone). Unrelated resource, not transferable as Japanese site's aux. Actual measured bottleneck in this configuration is heat rejection coil (~2 K fluid difference); direct optimized heat recovery is useful comparator/service, not electrical generator. Paper calls peak 13,940 kJ/h equivalent to ~3.87 kW yet writes 4.550 W likely formatting/numerical mismatch; exclude peak from calculations. Separate 7 W maximum TEG compost demonstration (Shangguan et al., https://www.sciencedirect.com/science/article/abs/pii/S0048969720341401, lines 41–47); not matched to Tochigi heat source. Credible strongest available source-specific conventional benchmark is optimized existing binary generator + heat exchange/cooling (also compare optimized direct heat use and water-coupled TEG on same resource). No reference 1 W cap. No quantified residual conventional electricity-stage weakness at Tochigi or access to resource.
 
## Executed conditional admission arithmetic
V8 tool isolate synchronous eval, tool displayed 0.0 s and returned output successfully; no OS process exit code. Exact duty arithmetic and hydraulic bounds, not calibrated device simulation. 700 W is an illustrative marker near reported maximum, not inferred mean. 60/72 assumed cycle, zero off output, A=1 W whole-cycle. Target 100 W useful electricity requires on-time mean (100+A)/d=121.2 W. The 5% statement and marker 700/60000=1.1667% cannot share these assumed simultaneous exact boundaries; 700 W is not exact maximum, unknown denominator (at 5% 700 W would need 14 kW heat). Do not claim contradiction or infer actual recovered 14 kW. Carnot using mean gas and cold water temperatures is illustrative reservoir-temperature benchmark, not actual time-integrated exergy limit. Pump bounds use assumed water cp=4180 J/kg/K, density1000 kg/m3, efficiency .6, deltaT=5/10/20 K and hypothetical heat loads 14 or 60 kW. 1 W all allocated to single water pump either when on or calendar averaged; other parasitics reduce allowance; no site pressure or loop topology assumed. Baseline process blowers not all incremental, but added pressure load must be counted; all conversion-specific electrical loads count including self-powered. If existing necessary airflow independent of conversion, do paired same-service ledger and avoid charging baseline twice. 
```js
const d=60/72, target=100, A=1, heat=60000, marker=700, cp=4180, rho=1000, eta=.6;
const x={duty:d,requiredOnMean_W:(target+A)/d,conditionalMeanIf700ThroughoutOn_W:marker*d,markerExhaustRatio:marker/heat,reportedFivePercentAt60kW_W:.05*heat,conditionalHeatAt700W5percent_W:marker/.05,conditionalCarnotAtMeanGasWater:1-(16.1+273.15)/(64.2+273.15),headBudget:[14000,60000].flatMap(Q=>[5,10,20].map(deltaT=>{const flow=Q/(rho*cp*deltaT);return {Q_W:Q,deltaT_K:deltaT,flow_Lps:flow*1000,maxDeltaP_Pa_ifOneWOn:eta/flow,maxDeltaP_Pa_ifOneWCalendarSharedOnlyWithThisPump:eta/(flow*d)}}))};
const checks=[Math.abs(x.requiredOnMean_W*d-A-target)<1e-10,Math.abs(x.markerExhaustRatio*heat-marker)<1e-10,x.reportedFivePercentAt60kW_W===3000,x.conditionalHeatAt700W5percent_W===14000,x.conditionalCarnotAtMeanGasWater>0&&x.conditionalCarnotAtMeanGasWater<1,x.headBudget.every(y=>Math.abs(y.maxDeltaP_Pa_ifOneWOn*y.flow_Lps/1000/eta-1)<1e-12)];
```
Actual output:
```json
{
  "duty": 0.8333333333333334,
  "requiredOnMean_W": 121.19999999999999,
  "conditionalMeanIf700ThroughoutOn_W": 583.3333333333334,
  "markerExhaustRatio": 0.011666666666666667,
  "reportedFivePercentAt60kW_W": 3000,
  "conditionalHeatAt700W5percent_W": 14000,
  "conditionalCarnotAtMeanGasWater": 0.1425818882466281,
  "headBudget": [
    {
      "Q_W": 14000,
      "deltaT_K": 5,
      "flow_Lps": 0.6698564593301435,
      "maxDeltaP_Pa_ifOneWOn": 895.7142857142858,
      "maxDeltaP_Pa_ifOneWCalendarSharedOnlyWithThisPump": 1074.857142857143
    },
    {
      "Q_W": 14000,
      "deltaT_K": 10,
      "flow_Lps": 0.33492822966507174,
      "maxDeltaP_Pa_ifOneWOn": 1791.4285714285716,
      "maxDeltaP_Pa_ifOneWCalendarSharedOnlyWithThisPump": 2149.714285714286
    },
    {
      "Q_W": 14000,
      "deltaT_K": 20,
      "flow_Lps": 0.16746411483253587,
      "maxDeltaP_Pa_ifOneWOn": 3582.857142857143,
      "maxDeltaP_Pa_ifOneWCalendarSharedOnlyWithThisPump": 4299.428571428572
    },
    {
      "Q_W": 60000,
      "deltaT_K": 5,
      "flow_Lps": 2.8708133971291865,
      "maxDeltaP_Pa_ifOneWOn": 209,
      "maxDeltaP_Pa_ifOneWCalendarSharedOnlyWithThisPump": 250.8
    },
    {
      "Q_W": 60000,
      "deltaT_K": 10,
      "flow_Lps": 1.4354066985645932,
      "maxDeltaP_Pa_ifOneWOn": 418,
      "maxDeltaP_Pa_ifOneWCalendarSharedOnlyWithThisPump": 501.6
    },
    {
      "Q_W": 60000,
      "deltaT_K": 20,
      "flow_Lps": 0.7177033492822966,
      "maxDeltaP_Pa_ifOneWOn": 836,
      "maxDeltaP_Pa_ifOneWCalendarSharedOnlyWithThisPump": 1003.2
    }
  ],
  "checks": [
    true,
    true,
    true,
    true,
    true,
    true
  ],
  "passed": 6
}
```
6/6 checks; no iteration convergence requirement; independent review not performed. At 60 kW and 10 K assumed water rise, 1.435 L/s; at .6 efficiency entire 1 W calendar budget allows 501.6 Pa pump pressure drop at d=.833, or 418 Pa for 1 W while on. Actual pump pressure unknown. 14 kW hypothetical gives 0.335 L/s and 2149.7 Pa calendar; not source-calibrated. Independent thermal loop documented 7.5 W mean fails <=1 W in that specific implementation even before conversion. 

## Disposition
PASS_SCOPED reported actual compost binary gross maximum and duration, independently reported thermal-loop pump consumption; FAIL_SCOPED separate 15 W half-duty heat collector under 1 W limit. HOLD integrated Tochigi same-service net/TGT100 and differentiated advantage; CANCEL routine intake / NO ELIGIBLE. Exact reopening: lawful accessible full 72 h repeated heat/temperature/flow/pressure and signed useful electrical energy/load trace, all conversion pumps/fans/control/conditioning and storage restoration, matched compost maturity/throughput/aeration and heat service with optimized binary reference, measured residual weakness and genuinely distinct coupling to overcome it. No advance/selection/development, stage/score/README/register edits, experiments/contact/spend/staff changes.
