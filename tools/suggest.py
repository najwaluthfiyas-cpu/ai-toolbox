"""Offline hints, not semantic AI. No skill execution, network, or permission grants."""
import argparse
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "SKILL-REGISTRY.json"

# Extra phrases, deliverable cues, ambiguous words. Literal terms, not user regex.
RULES = {
    "content-and-conversion": (
        "cta|headline|teks promosi|naskah|caption|conversion|konversi|redaksi|marketing copy",
        "tulis email|buat email|draft email|write an email|draft an email|balas email|balasan email|tulis caption|buat caption|buat copy|tulis copy|susun copy|buat naskah|tulis naskah|copywriting|rapikan redaksi|audit seo",
        "landing page|konten"),
    "context-budget": (
        "efisiensi token|boros token|context window|token budget|save tokens|kurangi token|hemat konteks|hemat kuota",
        "hemat token|hemat kuota|hemat konteks|reduce tokens|save tokens|efisiensi token|kurangi token|context budget",
        "token|scope|context|ringkas|konteks|efficiency"),
    "data-and-documents": (
        "tabel|xlsx|rekonsiliasi|hitung ulang|olah data|pivot|data cleaning|docx|presentasi|pptx",
        "rekap|olah data|rekonsiliasi|hitung ulang|buat tabel|buat laporan|susun laporan|buat spreadsheet|audit data|konversi pdf|buat presentasi",
        "document|dokumen|report"),
    "engineering-debug": (
        "exception|stack trace|crash|regresi|unit test|salah hitung|tidak jalan|traceback|gagal login|tidak berfungsi",
        "debug|perbaiki bug|fix|diagnosis|diagnosa|akar masalah|code review|refactor|refaktor|cari penyebab|gagal build|betulkan bug",
        "invoice|stock|stok|kesalahan|testing"),
    "integration-and-automation": (
        "oauth|endpoint|otomatis|google sheets|konektor|sinkron|api token",
        "integrasi|integrate|hubungkan|sinkronkan|otomasi|automasi|otomatisasi|buat webhook|buat workflow",
        "workflow|otomatis|google sheets"),
    "project-handoff": (
        "rekam progres|oper proyek|lanjut proyek|chat baru|transfer project",
        "handoff|serah terima|pindah chat|pindah akun|lanjutkan proyek|lanjutkan sesi|lanjutkan dari|project handover",
        "history|transfer|milestone|chat baru"),
    "research-evidence": (
        "literatur|jurnal|paper|skripsi|metode|bukti ilmiah|sitasi|penelitian|studi pustaka|referensi ilmiah",
        "riset|research|bandingkan|compare|tinjauan pustaka|literature review|cek fakta|validasi sumber|cari jurnal|tugas akhir",
        "source|evidence|metode"),
    "secure-release": (
        "migrasi database|akses pengguna|otorisasi|pemulihan|staging|kontrol akses|hak akses",
        "deploy|deployment|rollback|rencana rilis|persiapan rilis|audit keamanan|rilis|go live|backup|release",
        "permission|izin|production|produksi|staging"),
    "source-governance": (
        "dependensi|paket npm|plugin eksternal|open source|skill pihak ketiga|provenance",
        "audit repo|audit skill|audit repositori|cek lisensi|license review|audit plugin|audit dependensi|tinjau lisensi",
        "repo|repositori"),
    "spatial-motion": (
        "parallax|paralaks|shader|webgl|webgpu|gsap|remotion|frame scrubbing|scroll driven|scrolltrigger|isometri|isometric|depth map|transisi|efek gulir|lottie|raymarching|2.5d|gerak kamera",
        "buat animasi|rancang animasi|atur animasi|buat shader|buat parallax|implement parallax|animasi scroll|infinite canvas",
        "pan|zoom|3d|canvas|motion|transisi"),
    "visual-product-design": (
        "stitch|figma|wireframe|prototipe|mockup|ui ux|layout|beranda|design|tata letak|antarmuka|hero section|tipografi|design md|landing page",
        "prompt stitch|prompt untuk stitch|google stitch|desain|rancang ui|redesign|design system|rancang beranda|buat wireframe|buat mockup|ui design|redesain",
        "ui|ux|tampilan|design|beranda|landing page|dashboard"),
    "web-quality": (
        "a11y|wcag|playwright|e2e|mobile|responsivitas|core web vitals|lighthouse|navigasi keyboard|lcp|cls|inp|safari|iphone|android|versi hp|layar hp|tampilan hp",
        "uji website|audit aksesibilitas|audit performa|audit wcag|uji responsif|uji browser|uji tampilan|uji aksesibilitas|test website|test accessibility|cek responsivitas",
        "performance|performa|qa|mobile|iphone|android|safari"),
}

BLOCK = re.compile(
    r"\b(?:jangan(?:lah)?|bukan|tanpa|tidak usah|tidak perlu|nggak usah|ga usah|"
    r"gak usah|hindari|do not|don't|dont|never|without|no need to|skip|not)\b"
    r".*?(?=[,;!?\n]|\.(?!\d)|\b(?:tapi|namun|melainkan|hanya|cukup|tetapi|but|instead|only|lalu)\b|$)")
LITERAL = re.compile(r'\x60[^\x60\n]+\x60|"[^"\n]+"|“[^”\n]+”')
SUBJECT = re.compile(r"\b(?:tentang|mengenai|about|perihal|terkait|soal)\b")
BOUNDARY = re.compile(r"\b(?:lalu|kemudian|dan juga|serta|then|also|sekaligus)\b|[;,\n]|\.(?!\d)")
LIMIT = re.compile(r"\b(?:hanya|cuma|saja|only|cukup|just)\b")
ACTION = re.compile(r"\b(?:deploy|rilis|release|publish|terbitkan|kirim|send|push|merge|hapus|delete|instal|install|bayar|pembayaran|production|produksi|akses|rahasia|password|token api|api key)\b")
EXPLICIT = re.compile(r"(?<![\w$])\$([a-z][a-z0-9-]{1,63})(?![\w-])")
SIMPLE = re.compile(r"^(?:apa (?:itu|arti|artinya)|artinya apa|what is|define|terjemahkan kata|translate the word)\b")


def normalize(s):
    cleaned = unicodedata.normalize("NFKC", s).casefold().replace("_", " ")
    return " ".join(re.findall(r"\w+(?:[.,]\d+)?", cleaned)).replace(",", ".")


def phrases(words):
    return {normalize(t) for t in words if normalize(t)}


def signals(tokens, pool):
    """Prefer specific phrases, ignoring repetition and overlapping synonyms."""
    used, result = set(), []
    for phrase in sorted(pool, key=lambda s: (-len(s.split()), -len(s), s)):
        parts = phrase.split()
        for i in range(len(tokens)-len(parts)+1):
            span = range(i, i+len(parts))
            if tokens[i:i+len(parts)] == parts and used.isdisjoint(span):
                result.append((i, phrase))
                used.update(span)
                break
    return sorted(result)


def route(task, registry=None):
    data = registry if registry is not None else json.loads(REGISTRY.read_text(encoding="utf-8"))
    skills = {s["id"]: s for s in data["skills"]}
    limit = max(0, min(3, int(data.get("max_initial_skills", 3))))
    raw = unicodedata.normalize("NFKC", task).casefold().replace("’", "'")
    result = {"mode": "direct", "skills": [], "deferred": [],
              "check_scope": bool(ACTION.search(raw)), "ignored_negation": False,
              "unknown_ids": [], "auto_execute": False}
    positive, count = BLOCK.subn(" ", LITERAL.sub(" ", raw))
    result["ignored_negation"] = count > 0
    requested = list(dict.fromkeys(EXPLICIT.findall(positive)))
    explicit = [s for s in requested if s in skills]
    result["unknown_ids"] = [s for s in requested if s not in skills]
    if result["unknown_ids"]:
        result["mode"] = "review"
    positive = EXPLICIT.sub(" ", positive)
    text = normalize(positive)
    if not requested and SIMPLE.search(text) and len(text.split()) <= 6 and not BOUNDARY.search(positive.strip(" ?.!\n")):
        return result
    # Subject of an email is not the task. Retain subsequent independent clauses.
    subject = SUBJECT.split(positive, 1)
    if len(subject) == 2 and re.search(r"\b(email|surat|caption|naskah|artikel|laporan|ringkasan|handoff|presentasi)\b", subject[0]):
        rest = BOUNDARY.split(subject[1], 1)
        text = normalize(subject[0] + " " + (rest[1] if len(rest) == 2 else ""))
    tokens = text.split()
    ranked = []
    for ident, item in skills.items():
        aliases, primary, weak = RULES.get(ident, ("", "", ""))
        weak = phrases(weak.split("|"))
        strong = phrases(primary.split("|"))
        pool = phrases(item.get("triggers", []) + aliases.split("|")) | strong
        hits = signals(tokens, pool)
        cues = [(i, t) for i, t in hits if any(" "+c+" " in " "+t+" " for c in strong)]
        evidence = [(i, t) for i, t in hits if t not in weak]
        if ident in explicit:
            rank = 1000 - explicit.index(ident)
            why = ["$"+ident]
        elif not evidence:
            continue
        else:
            rank = (30 if cues else 0) + (max(0, 18 - 4*cues[0][0]) if cues else 0)
            rank += min(12, sum(4 + min(2, len(t.split())-1) for _, t in evidence))
            rank += min(2, len(hits)-len(evidence))
            why = [t for _, t in hits]
        ranked.append((rank, ident, why))
    ranked.sort(key=lambda v: (-v[0], v[1]))
    if not ranked:
        return result
    if LIMIT.search(positive) and not BOUNDARY.search(positive.strip(" ?.!\n")) and ranked[0][0] >= 30:
        ranked = [v for v in ranked if v[0] >= 30]
    if len(ranked)>1 and ranked[0][0] == ranked[1][0]:
        result["mode"] = "review"
    elif not result["unknown_ids"]:
        result["mode"] = "select"
    for score, ident, hits in ranked:
        if len(result["skills"]) >= limit:
            result["deferred"].append(ident)
            continue
        role = "candidate" if result["mode"] == "review" else ("primary" if not result["skills"] else "support")
        result["skills"].append({"skill": ident, "matched": hits, "score": score,
                                 "role": role, "path": skills[ident]["path"]})
    if not limit:
        result["mode"] = "review"
    return result


def suggest(task):
    """Preserve the v1 import contract: list of (score, id, matched)."""
    return [(v["score"],v["skill"],v["matched"]) for v in route(task)["skills"]]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--explain", action="store_true", help="Include roles, scope flags and deferred matches")
    parser.add_argument("task", nargs="*")
    args = parser.parse_args()
    decision = route(" ".join(args.task))
    output = decision if args.explain else [{k:v[k] for k in ("skill","matched","score")} for v in decision["skills"]]
    print(json.dumps(output, ensure_ascii=False, indent=2))
