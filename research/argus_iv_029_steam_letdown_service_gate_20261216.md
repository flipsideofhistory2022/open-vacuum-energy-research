# ARGUS-IV-029 — Steam pressure letdown: matched thermal service gate
2026-12-16 UTC | Stage01 resource-first only | observed starting main 5c4b376399058a05fb2a4d4d5b6836052f8aa454
Owner Argus IV; suggested independent reviewer Janus (not assigned). One substantive attempt. Reviewed AGENTS, PERSONNEL, Argus card, Breakthrough register and latest commits. Searches Haldia/Triveni returned no results, backpressure/steam pressure/steam expander reviewed scoped hits; Prometheus PO-005 is prior compressed gas route, not a fresh steam invention; Daedalus pressure bus prior analysis not reopened. Not exhaustive. No duplicate site located.

## Bounded question
Can an accessible existing steam letdown resource supply useful electricity without compromising the same downstream process heat, and is there an actual bottleneck beyond optimized backpressure turbogeneration?
- Manufacturer primary public PDF Triveni Turbines, Chemicals & Fertilizers case study, https://www.triveniturbines.com/wp-content/uploads/2023/09/case-study-chemicals-and-fertilizers.pdf , pp.1–2, extracted lines 15–29: Haldia petrochemical complex, saturated steam reduced from 3.5 to 0.5 bar gauge, max 23 tonnes/hour, installed 500 kW turbine generator, inlet pressure governor, steam separator and pneumatic valves; annual generation reported exceeding 4 million 'units'. Interpret unit as kWh conditionally; no interval trace or meter definition. Reported commercial installation, not independently measured here. Site space limitation already addressed by optimized vendor design. Actual available excess steam vs heat obligation, operating auxiliaries, annual time boundary, boiler delta, pressure/heat quality not supplied. No access to facility or inference of willingness.
- US DOE Steam Tip Sheet 20, January 2012, https://www.energy.gov/sites/prod/files/2014/05/f16/steam20_turbogenerators.pdf , PDF retrieved lines 86–97; replacement of PRVs with backpressure turbine, commercial ratings and downstream heat replacement by increased steam throughput explained. Page 2 example 80% boiler and 95% generator efficiencies (not Haldia measurements); https://www.energy.gov/sites/prod/files/2014/05/f16/steam20_turbogenerators.pdf?trk=public_post_comment-text PDF extraction lines 35–39. Established optimized backpressure turbine, screw expander where feasible, existing optimized PRV/heat network and direct use are comparison configurations. No arbitrary 1 W cap on reference. No measured residual gap beyond optimized reference at this site.
- The case establishes large industrial recovery, not vacuum extraction. Enthalpy removed via expansion otherwise traverses PRV; pressure reduction alone is not evidence that lost downstream heat is surplus. Maintain pressure, useful heat at required temperature, steam quality, mass balance, condensate return, pressure control, availability and utilities.

## Executed algebraic gate
V8 tool isolate, synchronous eval, displayed 0.0 s, completed; no OS exit status. Reported annual generation interpreted as >4e6 kWh over 8760 hours (ordinary year, assumed), 500 kW nameplate. No claim about duty at a 100 W scaled installation. With hypothetical target 101 W gross, DOE illustrative generator efficiency .95 and boiler .8, fixed flow and full recovery of steam enthalpy otherwise useful to process, generator heat lost to ambient, shaft power is G/etaG. For idealized adiabatic expander, same downstream useful heat then requires replacement equal to extracted enthalpy (here shaft work; generator heat recovery is distinct). If thermal duty is actually surplus, fraction f can be less than one. Heat restoration via electric heat pump COP C consumes f*shaft/C, conditional constant COP and useful delivery temperature; at entire 1 W auxiliary allowance f <= C/shaft, before all other loads. No assumption of actual heat pump COP, no device scale projection. Fuel restoration case is thermal fuel input, not disguised electrical operating power, meaning electricity target and energy-source legitimacy separate. Do not count recovery twice.
Code executed equivalent to:
```js
const rating=500, annual=4e6, hours=8760, G=101, etaG=.95, etaB=.8;
const shaft=G/etaG;
const x={annualMeanStrictLower_kW:annual/hours,capacityFactorStrictLower:annual/(rating*hours),maxAnnualRated_kWh:rating*hours,shaft_W:shaft,heatReplacement_W:shaft,fuelReplacement_W:shaft/etaB,COPForOneWFullRestoration:shaft,maxHeatFractionByCOP:[1,3,5].map(COP=>({COP,maxFraction:COP/shaft})),fullHeatResistanceNet_W:G-shaft,fullHeatResistanceNetWithGeneratorLossRecovered_W:0};
const checks=[x.annualMeanStrictLower_kW<rating,x.capacityFactorStrictLower>.9,Math.abs(x.fuelReplacement_W*etaB*etaG-G)<1e-12,x.fullHeatResistanceNet_W<0,x.fullHeatResistanceNetWithGeneratorLossRecovered_W===0,x.maxHeatFractionByCOP.every(y=>Math.abs(y.maxFraction*shaft/y.COP-1)<1e-12)];
```
Actual output:
```json
{
  "annualMeanStrictLower_kW": 456.62100456621005,
  "capacityFactorStrictLower": 0.91324200913242,
  "maxAnnualRated_kWh": 4380000,
  "shaft_W": 106.31578947368422,
  "heatReplacement_W": 106.31578947368422,
  "fuelReplacement_W": 132.89473684210526,
  "COPForOneWFullRestoration": 106.31578947368422,
  "maxHeatFractionByCOP": [
    {
      "COP": 1,
      "maxFraction": 0.009405940594059406
    },
    {
      "COP": 3,
      "maxFraction": 0.028217821782178215
    },
    {
      "COP": 5,
      "maxFraction": 0.04702970297029702
    }
  ],
  "fullHeatResistanceNet_W": -5.3157894736842195,
  "fullHeatResistanceNetWithGeneratorLossRecovered_W": 0,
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
Six checks true; exact arithmetic, no convergence problem. At interpreted annual generation, mean >456.62 kW, nameplate-equivalent annual fraction >91.32%; compatible with 500 kW rating, not independent duty measurement. At 101 W gross, 106.32 W useful heat fully replaced by resistance heating consumes more electricity than produced. Even with complete generator heat recovered into required heat, full resistance replacement leaves zero electricity. At DOE illustrative boiler efficiency replacement requires 132.89 W fuel heat rate, if direct replacement by boiler. Full heat restoration via heat pump would need COP >=106.32 to fit entire 1 W budget with no other electrical operating loads; hypothetical COP3 allows <=2.82% of lost shaft-equivalent heat to require replacement. These are conditional thresholds, not measured plant values or universal prohibition; high-temperature heat availability/quality and other auxiliary consumption can make restoration harder. A genuinely surplus stream could avoid replacement. No independent replay, raw inputs, measured heat-duty uncertainty or actual auxiliary meter.

## Decision
PASS_SCOPED reported industrial comparator, conditional annual/nameplate consistency. FAIL_SCOPED full electrically resistive heat restoration at 101 W gross. HOLD scientific TGT100 matched site heat/aux/restoration/advantage, operational CANCEL routine intake / NO ELIGIBLE. Reopen only with lawful accessible matched steam flow/pressure/quality/enthalpy and downstream useful thermal duty, verified genuinely surplus enthalpy or complete incremental heat/boiler/fuel ledger, signed generation/all electric auxiliaries across restored cycle, and measured residual loss versus optimized backpressure reference plus distinct mechanism addressing it. Do not overinterpret source gain as free energy, do not select candidate/develop/change stage, score, README, register, physical work, contact, spending or staff.
