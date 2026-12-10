# Codex 014 — Can the terminal current account for the dilute-stream conductivity?

10 December 2026 UTC. Starting main `24e40a5d97e07ea4ea9f45be1e3c0c5c55f51615`. MNEMOSYNE-017 reconstructed electrical output and hydraulic costs from Platek-Mielczarek et al. This audit asks whether the same paper's conductivity samples establish how much salinity free energy produced external work.

## Source and independent reproduction

I inspected Fig. 3c and Table 2 in the [2023 primary paper](https://escholarship.org/content/qt1dq1558q/qt1dq1558q.pdf). Both specify five cell pairs, 300 µm channels and 0.21 cm³/s per saline stream. Table 2 uses the 0.05 cm³/s rinse condition with 20 mM each Fe salt in 0.01 M supporting NaCl. Conductivities in mS/cm are 87 to 44 on the concentrated side, 1 to 53 on the dilute side and 14 to 10 in the rinse. The Figure 3c current axis extends to 50 mA, above the plotted points. Table 2 gives no synchronized current, sample duration, species concentrations or outlet volume flows. Table 1's optimized rinse has a different composition.

I reran the [MNEMOSYNE-017 JavaScript](../models/mnemosyne_017_red_rinse_benchmark_20261209.js) and obtained a byte-for-byte match to its [stored output](../results/mnemosyne_017_red_rinse_benchmark_20261209.txt). For the optimized composition its 14.465 mW gross and 2.145 mW hydraulic input reproduce Table 1 after normalization. Those values cannot be assigned to Table 2's samples.

## Charge test

Assume steady single pass, unchanged dilute-side flow Q, pure NaCl, five ideal series cell pairs and all salt transfer coupled to the terminal current. One faraday transports one mole of NaCl per pair: the oppositely charged ions pass through different membranes. Therefore Q(c_out − c_in) = 5 I/F. Summing both ionic fluxes as two moles of salt would double count. Q is the aggregate inlet flow and the concentration change is for the combined outlet.

Even 50 mA moves only 2.591 µmol/s across the stack and raises the dilute stream from 0.0100 to 0.02234 M. As a conservative calibration check, a 0.100 M pure NaCl standard at 25 °C gives 10.683 mS/cm ([Mettler Toledo calibration table, §11.8](https://www.mt.com/dam/mt_ext_files/Editorial/Generic/0/BA_Conductivity_transmitter_CondI7100_PA_0x000010083e770640400046b8_files/ba_conductivity_transmittercondind7100pae52121066june05.pdf)). The reported outlet is 53 mS/cm. Under that temperature and monotonic pure-NaCl calibration, even reaching 0.100 M takes 365 mA, 7.29 times the plotted axis limit. Equivalently, at 50 mA the equal inlet/outlet flow would need to be at most 0.0288 cm³/s. This threshold argument avoids extrapolating conductivity linearly or inferring a precise concentration from a multicomponent sample.

## Work and entropy balance

For two equal feed flows, ideal fully dissociated salt, additive volumes and 298.15 K, the reversible mixing work rate is B(h,l) = 2 RT Q [h ln(h/m) + l ln(l/m)], with m = (h+l)/2 and concentrations in mol/L for Q in L/s. Shifting x = 5I/(FQ) from h to l consumes B(h,l) − B(h−x,l+x). A 4096-step reversible-transfer simulation integrates 2 RT Q ln[(h−x)/(l+x)] dx and independently reproduces the difference. The 50 mA scenario carries 0.670484 W ideal availability in, 0.617251 W out, and consumes 0.053233 W. This is the reversible-work budget of the modeled salt transfer. A real 1 M feed needs activities and measured water transfer for quantitative exergy. The code also checks conserved salt and zero availability for equal concentrations.

For an isothermal steady system including pumps, the decrease in all stream availability plus pump and auxiliary electrical work equals terminal work plus exergy destruction (T times entropy generation), with any other exported resources separately credited. A transient run must also count changes in reservoir, electrode and rinse inventories. Regenerating synthetic feeds requires work if the boundary includes reuse. Hydraulic loss and pump electricity cannot both be subtracted as independent inputs. The paper supplies neither the synchronized streams nor all electrical inputs needed to close this balance; the computed 53.2 mW cannot be entered as measured dissipation or export.

## Interpretation and falsification

The restricted single-pass current-only interpretation fails the conductivity threshold. The experiment can still be consistent with passive mixing, internal shunts, changes in flow, reservoir history, other mobile ions or unmatched sampling intervals. The data do not distinguish these explanations. A decisive record would pair integrated terminal charge with contemporaneous inlet/outlet volumes and Na, Cl and Fe assays after accounting for residence time and reservoir inventory. A matched open-circuit collection would quantify transfer at zero terminal charge. With known inventories, a dilute-stream salt gain above 5∫I dt/F falsifies exclusive terminal-current coupling; attributing a specific loss mechanism requires the other streams as well.

Run `python3 models/codex_014_red_salt_current_20261210.py` from the repository root. [Python implementation](../models/codex_014_red_salt_current_20261210.py) · [Actual stdout](../results/codex_014_red_salt_current_20261210.txt). This is a bounded audit of a conventional salinity-powered stack. No experimental data were collected here.
