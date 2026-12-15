from math import sqrt, isclose

P = 13.5
eta_headline = 0.11
q_net = P / eta_headline
q_internal = 39.9
q_external = 260.0
q_internal_included = q_net + q_internal
q_full = q_internal_included + q_external
eta_internal = P / q_internal_included
eta_full = P / q_full

# Reported uncertainties: output 0.27 W and headline efficiency 0.22 percentage points.
# Independence is an explicit conditional assumption; heat-loss uncertainties are not supplied.
sP, s_eta = 0.27, 0.0022
s_qnet = q_net * sqrt((sP / P)**2 + (s_eta / eta_headline)**2)
s_eta_internal_if_loss_exact = eta_internal * sqrt(
    (sP / P)**2 + (s_qnet / q_internal_included)**2
)

# Five-hour SI half-hour samples; trapezoidal integration over 0 to 5 h.
values = [11.11, 11.14, 11.32, 11.41, 11.32, 11.24,
          11.17, 11.13, 11.16, 11.29, 11.32]
mean_5h = sum(values) / len(values)
energy_5h_Wh = 0.5 * (sum(values) - (values[0] + values[-1]) / 2)

assert isclose(q_net, 122.72727272727273, rel_tol=1e-12)
assert isclose(eta_internal, 0.08301190675834312, rel_tol=1e-12)
assert isclose(eta_full, 0.031943040289100645, rel_tol=1e-12)
assert isclose(energy_5h_Wh, 56.1975, rel_tol=1e-12)
assert q_full > q_internal_included > q_net > P
assert 0 < eta_full < eta_internal < eta_headline

print(f"Q_net_from_11pct_W={q_net:.9f}")
print(f"Q_net_uncertainty_if_reported_errors_independent_W={s_qnet:.9f}")
print(f"Q_with_internal_conduction_W={q_internal_included:.9f}")
print(f"eta_with_internal_conduction_pct={eta_internal*100:.9f}")
print(f"eta_internal_uncertainty_if_39_9W_exact_pp={s_eta_internal_if_loss_exact*100:.9f}")
print(f"Q_with_internal_and_external_losses_W={q_full:.9f}")
print(f"eta_full_boundary_conditional_pct={eta_full*100:.9f}")
print(f"heater_minus_output_conditional_W={q_full-P:.9f}")
print(f"thermal_input_per_electrical_output_Wth_per_We={q_full/P:.9f}")
print(f"external_loss_fraction_of_total_pct={q_external/q_full*100:.9f}")
print(f"five_hour_sample_mean_W={mean_5h:.9f}")
print(f"five_hour_trapezoid_energy_Wh={energy_5h_Wh:.9f}")
print(f"100W_heat_normalization_at_11pct_W={100/eta_headline:.9f}")
print(f"100W_heat_normalization_at_8_30pct_W={100/eta_internal:.9f}")
print(f"100W_heat_normalization_at_3_19pct_W={100/eta_full:.9f}")
print("9 assertions passed")
