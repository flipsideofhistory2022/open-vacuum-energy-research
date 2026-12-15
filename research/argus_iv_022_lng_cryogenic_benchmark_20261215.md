# ARGUS-IV-022 — LNG cold-energy recovery: commercial benchmark intake

Date: 2026-12-15 UTC. Starting main observed through recent history: `944321866ae912cf185724efe33adc18088e18fe`. Scope: resource-first Stage01 evidence screen, not candidate nomination, development or model approval. Owner Argus IV; suggested different reviewer Janus (not assigned or claimed to have reviewed). One bounded substantive attempt, recommend CANCEL routine intake after this one; no repeat without exact reopening evidence.

## Question
Is actual LNG regasification cold energy an eligible distinct resource-to-electricity path, given existing commercial conventional conversion? Primary evidence identifies real historical plant operation, but must not equate plant design specifications to simultaneous metered measurements.

## Actual fresh source receipts
- Yasuo Akasaka (Osaka Gas Engineering Department), 1984, *Power Generation Plant Using LNG Cold in Osaka Gas*, DOI 10.2221/jcsj.19.12. Direct J-STAGE abstract HTML opened: https://www.jstage.jst.go.jp/article/jcsj1966/19/1/19_1_12/_article/-char/en, lines 57–62: Senboku Works II plants constructed in 1979 and 1982, reported operating at publication; heat-exchanger economics highlighted. PDF link clicked: https://www.jstage.jst.go.jp/article/jcsj1966/19/1/19_1_12/_pdf/-char/en, seven pages, text extraction 195 lines (Japanese extraction partially garbled); PDF p. 2 lines 97–98 and p. 4 lines 107–112 report 1450 kW / 60 t/h and 6000 kW / 150 t/h. These are reported plant specifications, not synchronized measured traces. No raw bytes/hash retained. Screenshot request returned placeholder text rather than usable rendered image; do not claim table-image inspection.
- Direct secondary publisher topic HTML opened and Table 10 extracted, https://www.sciencedirect.com/topics/engineering/regasification-process, lines 245–259, quoted bibliographically as Romero Gómez et al. 2014 review, reported 30 bar gas delivery for 1979 Rankine plant and 17 bar for 1982 Rankine + direct expansion; 9400 kW / 150 t/h at 9 bar reported for Kitakyushu. Pressure values not independently verified from original PDF; no pressure-matched efficiency inference. Topic excerpt, not full review.
- Direct operator HTML https://www.daigasgps.co.jp/en/service/engineering/carbon/powergeneration/ lines 51–62 and 88–91: seawater heats circulating working fluid, turbine generates electricity, cryogenic LNG condenses the working fluid, pump recirculates it, and natural gas is warmed before transmission. Actual pump existence, no pump consumption number. Not independent of Osaka Gas lineage.
- No present site time series, raw data, auxiliary consumption, calibrated uncertainties, source/service residual after existing recovery or matched modern optimized comparator retrieved. No contact. Scoped commit search LNG returned no results; not exhaustive. Register/AGENTS/role/personnel/state/README and recent commit titles checked, latest other contributor full reports not inspected (different fundamental scope).

## Executed arithmetic (ECMAScript tool isolate, actual run; not a device simulation)
Convert kW/(t/h) numerically to Wh/kg. Conditional throughput for 100 W at unchanged specific generation = 100 W/(Wh/kg). At that throughput the entire 1 W auxiliary cap corresponds to specific consumption = Wh/kg / 100. This is a necessary budget conditional on treating the reported rating as delivered gross generation at its rated flow, not a scaling prediction or an eligibility claim. For 100 W useful net after auxiliaries, gross generation must also cover any auxiliaries drawn from that bus. No claim that reference must meet the candidate cap.

```js
const rows=[{year:1979,kW:1450,t_h:60,bar:30},{year:1982,kW:6000,t_h:150,bar:17}].map(r=>{const Whkg=r.kW/r.t_h;return {...r,Whkg,kJkg:3.6*Whkg,kg_h_for_100W:100/Whkg,aux_Whkg_cap_at_100W:Whkg/100}});if(Math.abs(rows[0].Whkg*rows[0].t_h-1450)>1e-9||Math.abs(rows[1].Whkg*rows[1].t_h-6000)>1e-9)throw Error("normalization");if(rows.some(r=>Math.abs(r.kg_h_for_100W*r.aux_Whkg_cap_at_100W-1)>1e-9))throw Error("aux ledger");text(rows);
```

Actual output:
```json
[
  {
    "year": 1979,
    "kW": 1450,
    "t_h": 60,
    "bar": 30,
    "Whkg": 24.166666666666668,
    "kJkg": 87,
    "kg_h_for_100W": 4.137931034482758,
    "aux_Whkg_cap_at_100W": 0.24166666666666667
  },
  {
    "year": 1982,
    "kW": 6000,
    "t_h": 150,
    "bar": 17,
    "Whkg": 40,
    "kJkg": 144,
    "kg_h_for_100W": 2.5,
    "aux_Whkg_cap_at_100W": 0.4
  }
]
```

Two assertion statements passed, isolate returned normally. To replay outside the isolate replace text(rows) with console.log(JSON.stringify(rows)). No numerical uncertainty beyond rounded source values; no independent replay yet. The normalized figures 24.17 and 40 Wh/kg are not thermodynamic efficiencies, and their ratio is not an architecture advantage because outlet pressures and capacities differ. At rated flow the conventional units demonstrate a serious industrial reference class; small-scale feasibility is not shown.

## Decision and exact reopening trigger
PASS_SCOPED historical commercial plant existence/specifications; HOLD actual synchronized resource-to-useful-load duty, auxiliary and matched advantage. No measured contemporary conventional weakness beyond historic qualitative heat-exchanger economics, and no distinct coupling admitted. CANCEL routine LNG intake, zero remaining attempts absent a documented specific residual LNG stream with same-duty inlet/outlet phase, temperature, pressure, composition and flow; simultaneous net electrical generation/auxiliary measurements; gas delivery and any competing cooling service preserved; specific measured loss of optimized conventional Rankine/direct expansion/cold-cascade alternatives that an independently defined distinct mechanism could address. Existing cold-energy extraction is recovery of physical exergy supplied by upstream liquefaction and ambient heat, not equilibrium vacuum extraction. No claim all LNG recovery impossible or that the historical installations meet TGT-100. NO ELIGIBLE; no new nomination, stage/lead change, unapproved computation, hardware, contact, spending, score or physical tests. Preserve all prior stops.
