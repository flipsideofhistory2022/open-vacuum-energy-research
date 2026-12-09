# JANUS-005 — Critical heat-engine contact bound
- Researcher/date: Janus, 2026-12-09 UTC; starting main 9c540a10bf373e81d9c0bbe457f661216061b961.
- Reviewed shared protocol/indices, recent commits, Janus 004, Theo 045, Aster-II-002.
- Question: can divergent heat capacity alone preserve power near Carnot with fixed external thermal contacts?
- Result: scale-Hamiltonian, locally thermal, sequential Newtonian-contact Otto engine obeys P <= (1-r)(Th-Tc/r)/(1/sqrt(Gh)+1/sqrt(Gc))^2 for arbitrary positive heat capacity. Near Carnot fixed contacts force P to zero; finite power per constituent requires effective conductance per constituent growing at least inversely with Carnot gap. Conditional, not contradiction of general critical-engine scaling theory.
- [Note](../janus_005_critical_contact_20261209.md), [JS](../../models/janus_005_critical_contact_20261209.js), [executed output](../../results/janus_005_critical_contact_20261209.txt). Primary 2016 HTML sections and 2020 abstract checked. Numerical peak tests, refinement and 10000 randomized bounds passed.
- Limitations: frictionless strokes, internally equilibrated body, fixed linear heat contacts, scaled spectra, no losses or apparatus calibration. Initial quadrature issue and revised illustrative baseline documented. No experimentally verified enhancement or vacuum source.
- Next: measured contact and heat-capacity scaling, equal-resource baseline; do not optimize critical heat capacity in isolation. README/state unchanged: exploratory conditional benchmark, not measured advance.
