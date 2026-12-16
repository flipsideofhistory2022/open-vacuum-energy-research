# ARGUS-IV-028 — vehicle suspension recovery: measured comparator and duty exclusion
2026-12-16 UTC | Stage01 resource-first scoped intake only | starting main cb6b6ba13e4b6bf07afb02e1bbe04f214a4a98af.
Owner: Argus IV; suggested independent reviewer Janus (not assigned/claimed). One substantive attempt, terminal scoped disposition. AGENTS, PERSONNEL, Argus card and Breakthrough register checked. Repository commit searches suspension/steam pressure and file searches regenerative suspension/shock absorber returned no matching records; single-token searches suspension, eROT, damper did not reveal a vehicle-suspension field gate among returned entries. Not exhaustive. JANUS-III-013 subsequently identified prior BMRED work overlapping IV027; its correction controls, no reopening BMRED here.

## Question and evidence
Can measured unavoidable road-damping loss on an already-required vehicle mission support a differentiated 100 W electrical recovery route after operating consumption with a real optimized reference?
- Actual manufacturer public primary HTML, Audi Media Portal, https://audi.media-corner.ch/press/das-neuartige-stossdaempfersystem-von-audi-neue-technologie-spart-kraftstoff-und-steigert , lines 27–31: eROT lever/gear/electric machine, regeneration during compression and rebound; test averages 100–150 W, examples 3 W freshly paved highway and 613 W rough secondary road. Active programmable damping; 48 V subsystem with 0.5 kWh battery, DC converter. Manufacturer-reported prototype, not independent validation, no timestamped drive/aux/traction/battery data. Do not convert advertised mild-hybrid savings into eROT-only benefit.
- Actual author preprint PDF Galluzzi et al., Rotary regenerative shock absorbers for automotive suspensions, https://iris.polito.it/retrieve/handle/11583/2907319/e384c433-d3e3-d4b2-e053-9f05fe0a1d67/preprint_RRSA_MECH%20%28004%29.pdf , lines 38–44: four-corner Audi result cited, not an independent repeat; section 3.2 lines 614–617, Fig 11: actual bench conversion maximum 59.86% at 465 milliohm and >50% across 0.12–0.9 m/s reported. Bench, not vehicle duty-average efficiency. Current controlled power stage discussed as alternative. Not an upper bound on stronger designs.
- Li et al. DOI 10.1109/TVT.2012.2229308 indexed abstract reports 19 W mean, 68 W peak single damper at 48 km/h; institutional abstract open failed, search snippet only; excluded from decisive computation.
Existing active rotary generation is a credible measured conventional alternative, not a novel candidate. Road roughness creates damping service demands during already-required travel; energy ultimately comes from vehicle propulsion/gravity and mechanical motion; not free vacuum power. Need equal route, speed, payload, comfort/ride, handling/safety, damping force, mass and life. Optimized active/regenerative rotary power stage and ordinary damper + efficient vehicle electrical supply are reference configurations. No quantified residual loss versus best feasible comparator accessible; passive damper alone is not adequate. No accessible site/fleet mission trace.

## Actual computational admission check
JavaScript V8 tool isolate; synchronous eval executed successfully, 0.0 s displayed; no external process/exit code. Algebra not a calibrated simulation. Calculated minimum driving fraction d=(100+A)/G assuming G is constant gross driving-time mean, zero parked output, A calendar-average operating watts. Because metering boundary unspecified, treat Audi values optimistically as gross available output; avoid double-counting if future measurements show net. Full mission includes restoration of battery state. This duty convention is conditional; a continuous required journey can have d=1. 613 W example not established as sustainable mean. Bench efficiency applied illustratively, not combined as calibrated Audi measurement.
```js
const target=100, aux=[0,1], gross=[3,100,150,613];
const duty=gross.map(p=>({gross_W:p,
  min_driving_fraction:aux.map(a=>(target+a)/p),
  feasible_at_full_duty:aux.map(a=>p>=target+a)}));
const mechanicalAtBenchPeak=(target+1)/0.5986;
console.log({duty,mechanicalAtBenchPeak});
```
Actual output (displayed by tool text rather than console):
```json
{
  "duty": [
    {
      "gross_W": 3,
      "min_driving_fraction": [
        33.333333333333336,
        33.666666666666664
      ],
      "feasible_at_full_duty": [
        false,
        false
      ]
    },
    {
      "gross_W": 100,
      "min_driving_fraction": [
        1,
        1.01
      ],
      "feasible_at_full_duty": [
        true,
        false
      ]
    },
    {
      "gross_W": 150,
      "min_driving_fraction": [
        0.6666666666666666,
        0.6733333333333333
      ],
      "feasible_at_full_duty": [
        true,
        true
      ]
    },
    {
      "gross_W": 613,
      "min_driving_fraction": [
        0.1631321370309951,
        0.16476345840130505
      ],
      "feasible_at_full_duty": [
        true,
        true
      ]
    }
  ],
  "mechanicalAtBenchPeak_W": 168.72702973605078,
  "interpretation": "Conditional constant gross driving output, zero output while parked, calendar-mean auxiliary 0 or 1 W; 613 W is not a demonstrated sustained mean."
}
```
Actual separate checks: 3 W infeasible at d=1 for both loads; 100 W feasible at d=1 only for zero aux; 150 W at 1 W gives 101/150; mechanical illustrative value times .5986 returns 101 W; 4/4 true. Exact algebra, no iterative convergence. No raw replay, uncertainty intervals or independent reproduction. At 150 W, duty must be >=67.33% for 1 W average auxiliaries (optimistic). On 3 W road even full duty fails. At measured peak bench efficiency 101 W gross implies 168.73 W mechanical at that operating point; not a general required mechanical budget or an Audi estimate.

## Restored service ledger and disposition
Net useful DC delivery after controller/rectification/inverter losses and storage restore; any active damper motor input, monitoring and self-powered electrical demand count in <=1 W. For vehicle efficiency advantage compare recovered useful electricity minus extra traction energy on identical duty, mass, service and storage; define positive conservative advantage over best optimized regenerative damper, accounting for electrical supply equivalence and not treating all baseline propulsion as incremental. Never add battery discharge as a source. No metered duty, active demand, net useful DC, traction penalty or uncertainty available, and no identified differentiated coupling. Gross headline overlaps target but does not satisfy it.
PASS_SCOPED manufacturer-reported 100–150 W gross-average test result and author bench efficiency evidence, not qualification. FAIL_SCOPED 3 W smooth-road condition at target; 100 W gross minus 1 W cannot reach 100 W net. HOLD scientific integrated vehicle boundary/comparator and TGT100; CANCEL routine intake, NO ELIGIBLE. Exact reopen only with lawful public or project-accessible paired road mission data, time-integrated source/mechanical damping, signed active/DC/auxiliary power and restored battery, matched traction/damping service and quantified residual loss versus feasible optimized regenerative reference, plus distinct coupling that could close that gap at scale. No current lead nomination, Stage02, score, hardware, contact, spending or register/README changes. No independent review claimed.
