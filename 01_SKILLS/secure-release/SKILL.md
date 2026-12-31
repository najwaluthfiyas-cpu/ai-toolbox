---
name: secure-release
description: Menjaga data, hak akses, transaksi, publikasi dan akses plugin sebelum perubahan release.
---

# secure-release

1. Tentukan trust boundary, authorized roles, staging/test fixtures, perubahan yang boleh dilakukan. Jangan expose draft/secret atau mengubah produksi tanpa izin.
2. Server-side authorization/RLS per object dan action, bukan hanya menu; schema validation, escape text, allowlisted components/URLs, CSRF/XSS/IDOR, idempotency, concurrency.
3. Simpan API integration minimal scopes dan official service. Jangan memasukkan arbitrary HTML/JS, remote workflow, service role ke browser. Tidak menambah hidden network/telemetry.
4. Preview vs publish terpisah; approval tied to exact revision, changes diff, rollback snapshot tested. Tool license, API/budget, irreversible ops harus dicek; staging terisolasi.
5. Test unauthed/role A/B, direct URL, unsafe payload, concurrent/retry, archive/hide and no unintended writes. Catat build/source/deploy identity and actual status.
Sumber: https://github.com/openai/skills (security-best-practices, security-threat-model); https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html .
