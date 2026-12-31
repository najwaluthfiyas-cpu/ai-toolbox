"""Behavioral contract for the offline helper. No network or model needed."""
import importlib.util
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("router", ROOT / "tools/suggest.py")
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

V = "visual-product-design"
Q = "web-quality"
M = "spatial-motion"
C = "content-and-conversion"
S = "secure-release"
D = "engineering-debug"
A = "integration-and-automation"
R = "research-evidence"
H = "project-handoff"
B = "context-budget"
T = "data-and-documents"
G = "source-governance"
# Exact order, including absence of irrelevant skills.
CASES = [
    ("Buat prompt Stitch untuk beranda dengan efek parallax, jangan deploy ke production", [V,M]),
    ("Tulis email tentang error API, bukan debug", [C]),
    ("Draft an email about release", [C]),
    ("Buat caption tentang dashboard", [C]),
    ("Buat prompt Stitch + parallax + aksesibilitas", [V,M,Q], "select"),
    ("Desain dashboard tanpa animasi", [V]),
    ("Jangan deploy, cek aksesibilitas", [Q]),
    ("Don't deploy, fix API error", [D,A]),
    ("$web-quality cek UI responsif", [Q]),
    ("$engineering-debug $secure-release cek error", [D,S]),
    ("Jangan pakai $secure-release, hanya debug", [D]),
    ("Jelaskan tulisan “deploy production”", []),
    ('Terjemahkan "debug this API"', []),
    ("Halo, selamat siang", []),
    ("Siapa yang ikut Zoom?", []),
    ("Apa itu API?", []),
    ("Kode invoice 101", []),
    ("Tolong ringkas", []),
    ("perizinan cuti", []),
    ("Buat prompt Stitch responsif", [V,Q]),
    ("Audit repo dan cek lisensi", [G]),
    ("Bandingkan jurnal untuk tugas akhir", [R]),
    ("Rekonsiliasi CSV dan Excel", [T]),
    ("handoff agar hemat kuota", [H,B]),
    ("Integrasi webhook dengan RLS", [A,S]),
    ("Buat parallax, bukan desain", [M]),
    ("bug form tidak responsif", [D,Q], "review"),
    ("Tulis naskah tentang API lalu audit repo", [C,G]),
    ("$tidak-ada", [], "review"),
    ("Buat desain landing page", [V]),
    ("Audit aksesibilitas untuk dashboard", [Q]),
    ("Uji website sebelum deploy", [Q,S]),
    ("Buat animasi 2,5D", [M]),
    ("Tinjau \x60$engineering-debug\x60", []),
    ("Tolong debug error, jangan kirim email", [D]),
    ("Riset harga terbaru, tidak perlu deploy", [R]),
    ("Koneksi API token", [A]),
    ("Perbaiki bug pada dashboard", [D]),
    ("Debug login tanpa deploy lalu uji website", [D,Q]),
    ("Jangan gunakan animasi 2.5D atau shader, fokus rekap CSV", [T]),
]


class Routing(unittest.TestCase):
    def test_fixtures(self):
        for task, expected, *mode in CASES:
            with self.subTest(task=task):
                result = m.route(task)
                self.assertEqual([x["skill"] for x in result["skills"]], expected)
                self.assertEqual(result["mode"], mode[0] if mode else "select" if expected else "direct")
                self.assertFalse(result["auto_execute"])
                for item in result["skills"]:
                    self.assertTrue((ROOT/item["path"]).is_file())

    def test_cap_and_defer(self):
        for limit in (1, 2, 3, 7):
            registry = json.loads(m.REGISTRY.read_text(encoding="utf-8"))
            registry["max_initial_skills"] = limit
            d = m.route("$web-quality $context-budget $source-governance $project-handoff", registry)
            self.assertEqual(len(d["skills"]), min(limit,3))
            self.assertEqual(d["deferred"][-1],H)

    def test_new_skill(self):
        fresh = {"skills":[{"id":"sample","triggers":["buat sampel"],"path":"example.md"}]}
        self.assertEqual(m.route("buat sampel",fresh)["skills"][0]["skill"],"sample")

    def test_no_echo(self):
        d = m.route("jangan deploy ke production; debug TESTDATA-442")
        self.assertTrue(d["check_scope"] and d["ignored_negation"])
        self.assertNotIn("442",json.dumps(d))

    def test_repetition(self):
        self.assertEqual(m.suggest("api api api"),m.suggest("api"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
