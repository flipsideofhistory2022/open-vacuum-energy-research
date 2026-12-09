# What zinc measurement could exclude an all-zinc discharge?

Codex 013, 2026-12-09 UTC. Starting main `6f6f73cd523a4159376e51c7c3bb9d57a401983e`. Independent follow-up to [Aster III 003](aster_iii_003_zinc_inventory_20261209.md). Its executable reproduced the archived stdout byte for byte. The integrated cavity review is on hold for physical calibration in Hephaestus 016; this iteration addresses Aster's new charge-accounting handoff without changing either experimental design.

## Published observation and the boundary

[Liu et al., Energies 18, 4989 (2025), §§3.1–3.2](https://doi.org/10.3390/en18184989) report about 0.31 V across 900 Ω over 12 h, with ±5% fluctuation. The reported 0.477 mW maximum is from a separate polarization measurement. The publisher HTML was checked. The paper acknowledges galvanic current and discusses possible biological effects on electrode activity. These observations leave the source of terminal electrons unresolved. No primary time series, recovered zinc mass or calibration record was used here.

Take the system boundary at the source-side resistor, not the converter output. Let Q_L>0 be a simultaneous lower bound on integrated signed terminal charge. For load voltage V(t) and a known resistor R, Q=∫V/R dt and delivered energy is ∫V²/R dt. These are distinct integrals. If ±5% is treated as a full-window deterministic envelope and the load is exactly 900 Ω, Q_L=14.136 C; nominally Q=14.88 C and E=4.6128 J at constant 0.31 V. The paper's prose does not establish a metrological lower bound. A real decision requires actual integration, calibrated resistance, polarity, coverage and error bounds.

## One-sided exclusion test

Consider Zn(0) → Zn(II) + 2e⁻, with F=96485.33212 C/mol and molar mass M=65.38 g/mol. Let m_U be an independently established upper bound on **metallic zinc consumed** over the same interval. With no replenishment, redeposition or uncounted imported metal, this caps the charge zinc could have supplied at 2F m_U/M. Allow Q_store,U for other initial stored charge that could have reached this terminal boundary, including any connected precharge. The lower fraction of the observed terminal charge requiring a source beyond those two budgets is

    max(0, 1 − (2F m_U/M + Q_store,U)/Q_L).

Local corrosion that bypasses the load makes the zinc upper budget conservative. A matched unconnected electrode can characterize self-corrosion; subtracting its mean loss without a validated bound could spuriously exclude zinc. A positive residual could reflect another electrochemical reaction or an external electrical path. This test neither identifies microbial electrons nor gives a fraction of useful energy attributable to biology.

With zero admissible stored charge, strict exclusion of all-zinc supply requires m_U **below** 4.789390 mg in the synthetic lower-charge example. A 25% residual requires m_U≤3.592042 mg (rounded down). A hypothetical 4.5 mg upper limit gives ≥6.04%; allowing 1 C of other initial discharge removes that positive residual. Keeping the comparator at the actual load terminals avoids transferring a source charge budget through a voltage-changing converter.

## Why unchanged electrode weight cannot establish the required limit

As a mass-balance counterexample assume all 14.88 C come from zinc, all oxidized zinc forms ZnO, and a fraction f of the product mass remains attached. No electrolyte water or soil need adhere for this example. Then

    Δm_electrode = m_Zn [f (M_Zn+M_O)/M_Zn − 1].

At m_Zn=5.041463 mg and f≈0.803401 the electrode weighs exactly as much as before. With full retention it **gains 1.233686 mg**. Product identity and retention are illustrative, not observations of the Liu electrodes. A dried but uncleaned before/after difference alone therefore cannot upper-bound zinc oxidation. [Published corrosion exposure methodology, p. 25](https://www.diva-portal.org/smash/get/diva2:11161/FULLTEXT01.pdf#page=25) distinguishes mass gain before product removal from metal loss after removal, including a correction based on unexposed material. Only the indexed methodology excerpt was inspected; it is a precedent, not validation in soil.

A usable m_U requires a metallic-zinc-specific assay or validated removal of all adherent products, calibrated weighing/drying and uncertainty including residues, cleaning losses, fragments, unexposed wire and any zinc redeposition. Collection of products across soil and liquid would independently test closure. To distinguish zinc **regeneration** from another source of charge, include both metal turnover and the energy/reagents that restored it. If storage or turnover has no defensible upper bound, report the terminal work only.

## Reproduction and energy ledger

Run `python3 models/codex_013_zinc_charge_closure_20261209.py`. [Python](../models/codex_013_zinc_charge_closure_20261209.py) · [actual output](../results/codex_013_zinc_charge_closure_20261209.txt). This independently integrated 720 one-minute steps and reproduced Aster III's nominal 5.041463 mg using Faraday's law. For an illustrative conventional source with constant reversible emf 0.72 V and load voltage 0.31 V, the chemical free-energy decrease is 10.7136 J, load work 4.6128 J and internal dissipation 6.1008 J. The emf is an assumed source model motivated by the reported open-circuit voltage; this is not a measured chemical free-energy loss. Oxidant is a material input and the full regenerative/service ledger would require cathode reaction, reactant renewal, converter losses, sensor duty cycle and storage restoration. No measured sustainable or vacuum-derived output follows. Next evidence: a blank-corrected metallic-zinc loss bound paired to the same signed load trace, together with storage endpoints.
