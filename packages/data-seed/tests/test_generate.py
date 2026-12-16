import csv
from threadline_seed.generate import generate, MATERIALS, INDICATORS


def read(p):
    with p.open() as f:
        return list(csv.DictReader(f))


def test_generate_is_sane_and_deterministic(tmp_path):
    generate(tmp_path, seed=1)
    sup = read(tmp_path / "suppliers.csv")
    assert 40 <= len(sup) <= 60
    assert all(s["material"] in MATERIALS for s in sup)
    assert all(1 <= int(s["tier"]) <= 4 for s in sup)
    assert all(float(s["volume_t"]) > 0 for s in sup)
    assert len({s["supplier_id"] for s in sup}) == len(sup)
    hexes = read(tmp_path / "hex_scores.csv")
    assert {h["indicator"] for h in hexes} == set(INDICATORS)
    assert all(0 <= float(h["score"]) <= 100 for h in hexes)
    # every supplier sits in a hex that has a score for every indicator
    scored = {(h["h3"], h["indicator"]) for h in hexes}
    assert all((s["h3"], i) in scored for s in sup for i in INDICATORS)
    generate(tmp_path / "b", seed=1)
    assert (tmp_path / "suppliers.csv").read_text() == (tmp_path / "b" / "suppliers.csv").read_text()
