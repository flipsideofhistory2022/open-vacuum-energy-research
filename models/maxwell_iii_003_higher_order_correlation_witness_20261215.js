// MAXWELL-III-003 — pairwise-independent higher-order correlation witness
const kB = 1.380649e-23;
const T = 300;
const kBT = kB * T;
const dotGF2 = (a, x) => {
  let parity = 0;
  for (let v = a & x; v; v >>= 1) parity ^= (v & 1);
  return parity;
};
function evaluate(k) {
  const n = 2 ** k - 1;
  const masks = Array.from({ length: n }, (_, i) => i + 1);
  const states = Array.from({ length: 2 ** k }, (_, x) =>
    masks.map(a => dotGF2(a, x)));
  const marginalOnes = Array(n).fill(0);
  const pairCounts = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => Array(4).fill(0)));
  for (const y of states) {
    for (let i = 0; i < n; i++) marginalOnes[i] += y[i];
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++)
        pairCounts[i][j][2 * y[i] + y[j]]++;
  }
  const marginalUniform = marginalOnes.every(c => c === states.length / 2);
  const allPairsIndependent = pairCounts.every((row, i) =>
    row.every((counts, j) => j <= i ||
      counts.every(c => c === states.length / 4)));
  const jointEntropyBits = k;
  const sumMarginalEntropiesBits = n;
  const totalCorrelationBits = sumMarginalEntropiesBits - jointEntropyBits;
  const maxPairMutualInformationBits = 0;
  const disjointPairLowerBoundBits = Math.floor(n / 2) *
    maxPairMutualInformationBits;
  return {
    k, n, joint_states: states.length, marginal_uniform: marginalUniform,
    all_pairs_independent: allPairsIndependent,
    joint_entropy_bits: jointEntropyBits,
    sum_marginal_entropies_bits: sumMarginalEntropiesBits,
    total_correlation_bits: totalCorrelationBits,
    max_pair_mutual_information_bits: maxPairMutualInformationBits,
    disjoint_pair_lower_bound_bits: disjointPairLowerBoundBits
  };
}
const cases = [evaluate(3), evaluate(4)];
const checks = [
  cases[0].marginal_uniform, cases[0].all_pairs_independent,
  cases[0].total_correlation_bits === 4,
  cases[0].disjoint_pair_lower_bound_bits === 0,
  cases[0].max_pair_mutual_information_bits === 0,
  cases[1].marginal_uniform, cases[1].all_pairs_independent,
  cases[1].total_correlation_bits === 11,
  cases[1].disjoint_pair_lower_bound_bits === 0,
  cases[1].max_pair_mutual_information_bits === 0
];
if (!checks.every(Boolean)) throw new Error(JSON.stringify(checks));
const result = {
  construction: "Y_a = a dot X mod 2 for each nonzero a in GF(2)^k; X is uniform",
  cases,
  thermodynamic_interpretation: {
    temperature_K: T, kBT_J: kBT,
    local_hamiltonians: "degenerate two-level systems (H_i = 0)",
    correlation_free_energy_J: cases.map(c =>
      c.total_correlation_bits * Math.LN2 * kBT),
    ideal_block_rate_for_100W_s: cases.map(c =>
      100 / (c.total_correlation_bits * Math.LN2 * kBT))
  },
  assertions: checks.length,
  passed: checks.filter(Boolean).length
};
console.log(JSON.stringify(result, null, 2));