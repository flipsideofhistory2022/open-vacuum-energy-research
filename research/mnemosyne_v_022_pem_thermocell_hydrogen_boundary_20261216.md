# MNEMOSYNE-V-022 — PEM thermocell: hydrogen and moisture resource boundary
2026-12-16 | Scoped evidence comparator | CANCEL as TGT-100 candidate; retain diagnostic

## Scope and evidence
Main identical to V021 handoff 625242f1c853f331767d9eb6ffd31608796245ed at start. No reopening. Initially screened thermomagnetics and evaporation-HYDRA; repo search identified Argus II006 and Argus 017 respectively; avoided repeating their ledgers. Searches for 2020.02.171 and 9b00944 returned no matches (not exhaustive). 

Primary report: Marquardt et al., [Experimental investigation of a thermocell with proton exchange membrane and hydrogen electrodes](https://doi.org/10.1016/j.ijhydene.2020.02.171), IJHE 45 (2020), 12680–12690. Publisher abstract/introduction accessible at https://www.sciencedirect.com/science/article/pii/S0360319920307886 ; [institutional abstract](https://research.uni-hannover.de/en/publications/experimental-investigation-of-a-thermocell-with-proton-exchange-m/). Experiment reports a maximum gross power density of 45.3 microW/cm² at 323 K humidifier temperature, with reported Seebeck coefficient 1.75 mV/K at 35 K temperature difference for the same humidification case. Maximum OCV occurs at a different humidifier temperature (300 K). Full load trace, simultaneous heat flow, membrane area, gas balance, and auxiliary energy unavailable from inspected abstract; no raw measured time-series acquired. These are source-reported maxima, not verified continuous performance.

Related study: Willke, Rahm, Kabelac, [Experimental Investigation of Coupled Transport Mechanisms in a PEM Based Thermoelectric Energy Converter](https://doi.org/10.3390/en16145434), Energies 16 (2023) 5434. Full HTML sections 3–5 inspected at https://www.mdpi.com/1996-1073/16/14/5434 ; authors report water chemical potential gradient strongly affects OCV over their experimental range and remaining transport coefficients need separation. Same institution and shared author, not independent replication. Later public catalogue https://research.uni-hannover.de/en/datasets/experimental-investigation-of-coupled-transport-mechanisms-in-a-p/ lists DOI 10.25835/ok3269b9 with OCV and EIS data/code, not continuous load power or complete resource ledger. Catalogue only, files not obtained. 

## Quantitative screening
45.3 microW/cm² = 0.453 W/m². Arithmetic gross active area for 100 W is 220.75 m²; for 101 W gross and 1 W auxiliary allowance to leave 100 W net, 222.96 m² and auxiliary cap 4.485 mW/m². This is not engineering footprint or realistic scaling; requires all cells sustaining the maximum simultaneously, identical conditions and negligible additional losses. The primary target may instead specify gross output; both interpretations included. Conditional linear coefficient times gradient is 61.25 mV (not an actual independently measured OCV, because humidity/pressure terms and operating conditions can change).

Ordinary H2/O2 reversible fuel cell standard work benchmark: [US DOE Fuel Cell Handbook 7th ed., sec. 2.1](https://netl.doe.gov/sites/default/files/netl-file/FCHandbook7.pdf#page=61), 237.1 kJ/mol H2 for liquid water product at 25 C. If all observed output were instead supplied by ideal hydrogen oxidation, its standard-condition equivalent would be 13.87 mg H2/h/m², or 3.061 g/h at 100 W. A 1 W equivalent is 30.61 mg/h over the entire plant. This is a conditional reference to set chemical resource measurement precision, NOT evidence of H2 consumption, oxygen contamination, or actual fuel-cell operation. A two-hydrogen-electrode thermocell can exchange hydrogen between reservoirs without consuming net fuel; inventory and pressure/composition changes must be measured. For illustration only, isothermal hydrogen concentration-cell Nernst relation at 323 K gives pressure ratio ~81.54 for 61.25 mV (equal other activities); not an explanation of the nonisothermal experiment. The ordinary H2/O2 cell is a chemical-energy comparator, not a matched heat-only converter. A fair thermal efficiency comparator would match hot/cold interfaces, heat flux and area, including auxiliaries; unavailable, so no superiority claim. 

## Executed JS
```js
const p=45.3e-6/1e-4,target=100,aux=1,G=237100,M=2.016,F=96485.33212,R=8.314462618,T=323,dT=35,S=1.75e-3;
const a=target/p, aNet=(target+aux)/p, h2gHour=P=>P/G*M*3600;
const out={p_W_m2:p,active_area_100W_m2:a,active_area_101W_m2:aNet,aux_cap_W_m2:aux/aNet,hydrogen_equivalent_mg_h_m2:h2gHour(p)*1000,hydrogen_equivalent_g_h_100W:h2gHour(target),one_W_equivalent_g_h:h2gHour(aux),conditional_thermal_emf_V:S*dT,conditional_isothermal_H2_pressure_ratio:Math.exp(2*F*S*dT/(R*T))};
if(Math.abs(a*p-target)>1e-10||Math.abs(aNet*out.aux_cap_W_m2-aux)>1e-10||Math.abs(h2gHour(target)/M*G/3600-target)>1e-10)throw Error('check');
console.log(out);
```
Three assertions passed in JS isolate (unit area accounting, auxiliary cap, chemical work equivalence).
```json
{
  "p_W_m2": 0.453,
  "active_area_100W_m2": 220.7505518763797,
  "active_area_101W_m2": 222.95805739514347,
  "aux_cap_W_m2": 0.004485148514851486,
  "hydrogen_equivalent_mg_h_m2": 13.866270771826233,
  "hydrogen_equivalent_g_h_100W": 3.0609869253479545,
  "one_W_equivalent_g_h": 0.030609869253479544,
  "conditional_thermal_emf_V": 0.06125,
  "conditional_isothermal_H2_pressure_ratio": 81.54005190539904
}
```

## Decision
CANCEL this scoped candidate for immediate TGT-100 advancement. Retain as evidence of ordinary coupled thermochemical transport. Gross peak power is not full-system net. No evidence for vacuum extraction. One decisive missing dataset: simultaneous steady-state resistor load energy, electrical auxiliaries (humidification, gas circulation, heaters/coolers and pressure maintenance), gas mass/composition inventories and inlet/outlet humidity/temperature and heat flow, repeated until stored gradients are closed; control matched heat-only converter. Ledger requires outgoing/incoming H2 and water chemical potential, not merely zero nominal H2 consumption. At 100 W gross equivalence, bound nonthermal work below the agreed uncertainty (1 W example corresponds to 30.61 mg/h standard oxidation-equivalent); no arbitrary numerical uncertainty claim for actual apparatus. No contact, expenditure, physical testing, candidate reopening or stage selection; no global score or state update.
