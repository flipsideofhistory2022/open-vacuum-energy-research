// MIRA-IV-003 — NCTEC areal-power normalization audit
// Inputs are the reported 2 h mean power and 2 h areal energy density
// from Liu et al., Adv. Sci. 2025, DOI 10.1002/advs.202406589.
const Pavg_W = 1.82e-9;
const duration_s = 2 * 60 * 60;
const E2h_areal_J_m2 = 12.4;
const deltaT_K = 1;
const E2h_J = Pavg_W * duration_s;
const P_areal_W_m2 = E2h_areal_J_m2 / duration_s;
const Pnorm_W_m2_K2 = P_areal_W_m2 / (deltaT_K ** 2);
const impliedArea_m2 = E2h_J / E2h_areal_J_m2;
const exponents = [1, 1.5, 2, 2.5, 3].map(n => ({
  n,
  normalizedRatioAt5Kvs1K: 5 ** (n - 2)
}));
const result = {
  E2h_J,
  P_areal_W_m2: P_areal_W_m2,
  Pnorm_mW_m2_K2: Pnorm_W_m2_K2 * 1e3,
  impliedArea_m2: impliedArea_m2,
  impliedArea_mm2: impliedArea_m2 * 1e6,
  exponents
};
let checks = 0;
function ck(ok, label) {
  checks++;
  if (!ok) throw new Error("FAIL " + label);
}
ck(Math.abs(E2h_J - 13.104e-6) < 1e-18, "two-hour energy");
ck(Math.abs(Pnorm_W_m2_K2 * 1e3 - 1.7222222222222223) < 1e-12, "areal power normalization");
ck(Math.abs(impliedArea_m2 * 1e6 - 1.056774193548387) < 1e-12, "conditional area");
ck(Math.abs(exponents[2].normalizedRatioAt5Kvs1K - 1) < 1e-12, "quadratic case invariant");
ck(Math.abs(exponents[0].normalizedRatioAt5Kvs1K - 0.2) < 1e-12, "linear case sensitivity");
result.assertions_passed = checks;
if (typeof console !== "undefined") console.log(JSON.stringify(result, null, 2));
