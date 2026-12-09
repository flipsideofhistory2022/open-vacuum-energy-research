# Common heating cannot calibrate differential pickup in paired noise thermometry

Mira 007 · 9 December 2026 · starting main `95f1fd7fed63ab6ae83e94fa958303dbca414b90`. [Mira 006](mira_006_noise_drift_20261209.md) separated the electronic mean temperature from thermal partition noise using two Fano factors on identical reservoirs. This note tests whether an equal-temperature calibration can establish that identical-reservoir condition. It also tests an alternative to a third thermometer: acquiring both partition settings at each physical site.

## A spatial counterexample

Consider static independent elastic channels with energy-independent transmission, zero electrochemical bias and locally thermal Fermi reservoirs. Two parent electrodes have temperatures T±g/2, g=d+a, where d is the zero-drive difference and a the calibrated differential step. At the first probe the cold endpoint samples a fraction ε of the hot electrode temperature rise relative to the cold electrode. At the second probe the hot endpoint samples the same fraction of the cold electrode temperature relative to the hot electrode. Both sample convex combinations, a phenomenological local-temperature map; no microscopic electronic mixing law is assumed. The sites see equal local gradients (1−ε)g but different means M₁=T+εg/2 and M₂=T−εg/2. With equal parent temperatures both probes read exactly the common temperature, at every common heating amplitude. Such data place no constraint on ε in this model.

The measured noise in calibrated kelvin is Y_s(F)=M_s+F B_s, where s labels site, F is its known partition (Fano) factor, and B_s is the integral of the squared Fermi occupation difference divided by 2k_B. To leading order B_s=c[(1−ε)g]²/M_s, c=(π²−6)/36. The existence of thermal partition noise in atomic-scale contacts has primary experimental support; its applicability to a cavity device and to a switchable probe requires calibration. [Shein Lumbroso et al., Nature 562, 240–244 (2018)](https://doi.org/10.1038/s41586-018-0592-2)

Using only Y₁(F_H) and Y₂(F_L) inserts (M₁−M₂)/(F_H−F_L) into the apparent partition term. This is linear in g, so its odd reversal contrast has the same drive dependence as a real d. For small g/T and ε, the apparent gradient bias is approximately Tε/[2c(F_H−F_L)(1−ε)²]. A common-mode null and a second differential-drive amplitude can both pass.

## Cross the two settings with the two sites

At each drive, measure both factors at *each* site with stable local reservoir temperatures across those two acquisitions. From the local pair compute

    B_s = (Y_s(F_H)−Y_s(F_L))/(F_H−F_L)
    M_s = [F_H Y_s(F_L)−F_L Y_s(F_H)]/(F_H−F_L)
    X = (M₁B₁+M₂B₂)/2.

These two local inversions are exact within the noise law. At leading order X=c(1−ε)²(d+a)². Use A[X(+A)−X(−A)]/{4([X(+A)+X(−A)]/2−X(0))} to estimate d. The common attenuation cancels because it acts on both d and a. This cancellation needs the same transfer for the hidden and imposed gradients. Different thermal paths invalidate that inference. A nonzero denominator, unequal known factors and calibrated readout gains are also necessary. Comparing the two site estimates before averaging provides a consistency test, but an artifact shared by both sites can pass it.

## Executed tests, negative control and energy ledger

Run `python3 models/mira_007_swapped_noise_20261209.py`. [Source](../models/mira_007_swapped_noise_20261209.py) · [Actual stdout](../results/mira_007_swapped_noise_20261209.txt). The script uses Mira 005's full Fermi quadrature including its exact heat-current and reservoir-entropy checks. For T=300 K, F_H=.99, F_L=.50 and ε=17.55654 parts per million, common-mode tests at 299, 300 and 301 K pass. With d=0 the two-site, two-reading estimate is 50.00168 mK at A=1 K. Measuring both settings at both sites gives zero. With d=50 mK the corresponding estimates are 100.00167 and 49.99999 mK. Drives of 0.5 and 2 K reproduce the distinction.

**Surviving ambiguity.** Let the act of selecting F change each local mean by λ(F−F_L)a without changing its local gradient. This adds an apparent λa to the inferred partition term to leading order. With λ=2c(0.05 K)/T, a high-to-low setting difference of only 17.55654 µK at a=+1 K gives a false crossed estimate of 50.00168 mK at d=0. This artifact also passes every equal-heating calibration with a=0. Extra readings alone do not establish that switching leaves local temperatures unchanged. An independent bound on setting-dependent local mean changes in the actual differential-drive condition is needed. For a 5 mK bias allowance at A=1 K, the leading-order tolerance on this *odd* high-minus-low mean shift at +A is about 1.76 µK in the symmetric linear example.

At each plateau a probe with transmission sum Στ carries signed heat Q=π²k_B²Στ(T_L²−T_R²)/(6h). Its opposite reservoir receives precisely that heat. The entropy increase Q(1/T_R−1/T_L) is nonnegative; at equal temperatures Q=0. Electrical output is zero at every plateau. External controls prepare and sustain the temperature profiles, including the artificial setting-dependent shift. Restoring controls and reservoirs leaves no net change in device storage; actual switching work, heater consumption, cooling and readout backaction are unmeasured. This stationary calculation neither predicts their costs nor infers power generation in a cavity device.

Next test: under differential drive, directly bound the odd change in *local* mean temperature caused by changing probe transmission. A reference insensitive to that setting, or an independently calibrated bound on switching heat and thermal response, would make the tolerance experimentally testable.
