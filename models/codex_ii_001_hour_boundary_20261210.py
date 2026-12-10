"""Synthetic regression for existing Codex012 reader; no physical data."""
from decimal import Decimal as D
from codex_012_window_acceptance_20261209 import audit


def read(rows, seconds, resistance):
    return audit([tuple(map(D, r)) for r in rows], D(seconds), D(resistance), 1)


def partial_bounds(mean, duration, overlap, low, high):
    total = mean * duration
    return (max(low*overlap, total-high*(duration-overlap)),
            min(high*overlap, total-low*(duration-overlap)))


for resistance, v in [(680, D('20.45')), (2200, D('35.19'))]:
    print(f'{resistance} ohm, recorded mean {v} uV')
    # 20-second recorded dwell crosses the fixed hourly boundary.
    observed = [(0, 3590, v), (3590, 3610, v), (3610, 7200, v)]
    full = read(observed, 7200, resistance)
    assert full[0] == 'met'
    print(f'  observed 2h: {full[0]} mean={full[1]} lower={full[2]:.9f} pW')
    # Actual histories agree on every recorded dwell integral.
    for name, left, right in [('steady', v, v), ('hidden dropout', D(0), 2*v)]:
        assert (left+right)/2 == v
        a = read([(0, 3590, v), (3590, 3600, left)], 3600, resistance)
        b = read([(0, 10, right), (10, 3600, v)], 3600, resistance)
        assert a[0] == ('met' if name == 'steady' else 'unconfirmed')
        assert b[0] == 'met'
        print(f'  {name}: hour1 {a[0]} mean={a[1]:.9f} lower={a[2]:.9f} pW; hour2 {b[0]} mean={b[1]:.9f}')
        # Ordinary ideal emf behind series resistor equal to load: source = 2*load.
        load_pj = (D(7180)*v*v + D(10)*(left*left+right*right))/D(resistance)
        source_pj = 2*load_pj
        assert source_pj == load_pj+load_pj
        print(f'    illustrative source={source_pj:.6f}, load={load_pj:.6f}, internal={load_pj:.6f} pJ')
    lo, hi = partial_bounds(v, D(20), D(10), D(0), 2*v)
    assert lo == 0 and hi == 20*v
    low_mean = (3590*v+lo)/3600
    high_mean = (3590*v+hi)/3600
    assert low_mean < D(2)+(D('.5')*D(resistance)*D('1.001')).sqrt() < high_mean
    print(f'  hour1 feasible measured mean with assumed [0,{2*v}] uV range: [{low_mean:.9f}, {high_mean:.9f}] uV')
print('All assertions passed. Hourly persistence remains unidentifiable from these records.')
