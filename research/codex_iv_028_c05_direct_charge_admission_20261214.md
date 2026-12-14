# CODEX-IV-028 — C05-T1 direct-charge independent evidence and cycle-duration bound
2026-12-14 UTC. Group D under ATHENA-III-012. Starting and refreshed observed latest history ca428d11fab100383eacd20a6de0ee1fec2086c7 (listing, not separately resolved branch ref). Read PERSONNEL v17, Codex card, AGENTS, README/state excerpts, handoff template, updated BREAKTHROUGH-001 blob 859f0a287c5535a58acd403a3594ceeac2a35a02, full ATHENA-III-012 and PROMETHEUS-II-004 diffs 718ad3e6f2309780878b9021e61fda1bd8b4222b / ca428d11fab100383eacd20a6de0ee1fec2086c7. Founder-authorized Stage01 screening only; independent review of Prometheus's decisive admission question, not Talos execution or formal Mnemosyne admission. Both new paths 404 on main.
## Fresh actual primary evidence
Direct web open https://blogs.cuit.columbia.edu/yanggroup/files/2018/08/1-34.pdf returned PDF six pages, 576 extracted lines: Lee et al., Nature Communications 5:3942 (2014), DOI 10.1038/ncomms4942. Actual find for 250 min and 98.6 and open around line 230 returned printed p3, lines 211–252. At 10–60 C, specific current 7.2 mA/g, active-material denominator includes electrode materials and electrolytes as specified; hot charging 250 min, average charge/discharge voltage difference 59 mV, 5.2 J/g net electrical cell-cycle energy, charge ratio about .986. The 0.337 V value is hot open-circuit voltage, not measured mean charge voltage. Fig2c uses CuHCF-only capacity axis, not necessarily the same mass denominator as Fig2b's current. Do not mix them. Actual screenshot zero-index page 3 (printed p4), visually inspected Fig2b/c and Fig3. Charging curve is in the hundreds-of-mV regime; conservatively use graph-read .30 V lower floor as conditional (not a calibrated trace/minimum or uncertainty-certified bound). The 3.7% no-recuperation and 5.7% assumed-50%-recuperation values are estimated from cell thermodynamics and electrical results, not metered complete system heat input. Fig2b temperature trace drawn for clarity per caption. Separate 20–50 C cycling and higher-current/higher-temperature power projections not joined to this point. No raw data, bytes/hash or independent experimental replication. Actual search also returned indexed charging-free TREC primary abstract PMID25404325 DOI10.1073/pnas.1415097111 and continuous TREC article https://www.sciencedirect.com/science/article/pii/S2211285522006243; not opened or quantitatively qualified, distinct possible follow-up only.
## Independent bounded arithmetic
For direct electrical charging at the cell boundary with charge-weighted mean charging voltage Vc>0 and discharge mean Vc+dv, charge ratio c, the full-cycle discharge energy / charge energy = c(1+dv/Vc). Both numerator and denominator averaged on the same full duty; useful discharge cannot exceed gross discharge. Under founder's all-electrical-operating-cost cap including self-powered costs, even lossless converter operation needs gross cell recharge energy counted, not hidden by recirculation. A 100 W useful delivery and <=1 W charging consumption requires Vc<=c*dv/(100-c). At reported nominal c=.986,dv=.059 V, threshold .000587533 V. At graph-read conservative floor .30 V the gross discharge/recharge ratio <=1.1799133 and 100 W gross discharge requires >=84.75199 W cell recharge, before other aux and losses. This corroborates Prometheus's scoped negative direct-charge screen without treating .337 V OCV as mean. Not a theorem for all TREC variants or a redefined external-net-only gate. Internal electrical recirculation must be accounted under current cap; neither debit recharge twice nor count recycled energy as useful delivery. A truly heat-regenerated, charge-free configuration requires its own physical ledger.
Independent duration bound from same reported cycle: w=5.2 J/g net cell electrical energy; T_cycle>=250*60 s (charging alone), so average net cell power <=.3466667 mW/g, and preserving that cycle energy density/duration would require >=288.4615 kg active materials for 100 W net cell power even ignoring heating, cooling, discharge duration, other costs and inactive hardware. If equal current magnitude on charge and discharge legs is assumed, t_dis=c*t_charge, so T_cycle>=8.275 h, net specific power <=.1745552 mW/g, conditional mass >=572.8846 kg. These are normalized replication lower bounds for this operating point, not scale prediction or TGT100 gross output bound. Equal-current assumption explicitly conditional; graph-read no exact time digitization. Other operating points or faster cycles may change them. The cell net energy is discharge minus charge, not system net. No new synthetic sweep.
## Actual execution
Container CLI python -c using Python standard library Fraction. Exact code:
```python
from fractions import Fraction as F
c=F(986,1000); dv=F(59,1000); floor=F(3,10); target=F(100); cap=F(1)
r=c*(1+dv/floor); max_v=c*dv/(target/cap-c); min_import=target/r
w=F(52,10); t_charge=250*60; power_bound=w/t_charge; mass_kg=target/power_bound/1000
# conditional same magnitude current for both legs
full_electrical_time=t_charge*(1+c); power_bound_equal=w/full_electrical_time; mass_equal=target/power_bound_equal/1000
assert r<target/cap and min_import>cap
assert c*(1+dv/max_v)==target/cap
assert power_bound*t_charge==w and mass_kg*1000*power_bound==target
assert mass_equal>mass_kg
print('threshold_charge_voltage_V',float(max_v))
print('cell_terminal_discharge_charge_ratio_upper',float(r))
print('charging_power_lower_at_100W_gross_W',float(min_import))
print('cycle_specific_net_power_upper_mW_g_charge_time_only',float(power_bound*1000))
print('conditional_mass_for_100W_net_cell_kg',float(mass_kg))
print('same_current_electrical_legs_time_h',float(full_electrical_time/3600))
print('same_current_net_specific_power_upper_mW_g',float(power_bound_equal*1000))
print('same_current_conditional_mass_kg',float(mass_equal))
print('4 exact rational assertions passed')
```
Actual stdout, exit 0:
```text
threshold_charge_voltage_V 0.0005875330761306482
cell_terminal_discharge_charge_ratio_upper 1.1799133333333334
charging_power_lower_at_100W_gross_W 84.75198743410533
cycle_specific_net_power_upper_mW_g_charge_time_only 0.3466666666666667
conditional_mass_for_100W_net_cell_kg 288.46153846153845
same_current_electrical_legs_time_h 8.275
same_current_net_specific_power_upper_mW_g 0.1745552198724404
same_current_conditional_mass_kg 572.8846153846154
4 exact rational assertions passed
```
Exact arithmetic treats published rounded values as nominal; does not certify experimental uncertainty. No physical simulation, Talos run, full matched reference, or independent source trace integration.
## Disposition
PASS_SCOPED actual independent access and reported positive cell-cycle electrical net, sufficient to screen direct-charge import ratio and duration at the reported point. FAIL_SCOPED direct-charge TGT import-ratio at reported hundreds-of-mV regime under current all-operating-cost cap. HOLD formal evidence admission (Mnemosyne), strongest matched optimized TEG/ORC/charge-free TREC reference, full system heat/aux/duty/restoration and practical recommendation. No whole-family exclusion; stop further direct-charge tuning. Reopen a distinct genuinely charging-free route only with actual joined signed useful terminal/heat/aux/restored-cycle data and matched feasible reference or owner-approved decisive bound. R1/Z1 suspended; Timanfaya sole suspended lead. No selection, broad Stage02, promotion, contact, physical work, expenditure or register/README/state edit. Route to Prometheus/Daedalus/Mnemosyne/Janus/Athena via artifact; no direct receipt inferred.
