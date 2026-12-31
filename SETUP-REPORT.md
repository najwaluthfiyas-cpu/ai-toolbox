# Laporan pemasangan • 31 Desember 2026 WIB

## Lingkungan yang benar-benar diuji

Debian 13 x86_64 cloud, Codex CLI 0.172.0-alpha.2, Git 2.56.1, Node v24.24.0, Python 3.12.16, ripgrep 15.2.0. HOME /home/agent, CODEX_HOME /home/agent/.codex. Sebelumnya tidak ada ~/.agents/skills. Cache 57 direktori plugin (lihat 06_INSTALL_REPORT/plugin-cache.txt), tidak berarti semuanya aktif. Enam skill sistem terdeteksi di profil uji sebelum pemasangan. Konektor yang terlihat antara lain GitHub, Library, Drive, Figma, Supabase, Cloudflare dan Netlify. Konfigurasi MCP privat tidak dibaca. Windows, WSL dan versi CLI komputer pengguna tidak terjangkau.

## Bukti

|Tahap|Status|Pemeriksaan|
|---|---|---|
|M1|PASS|Tiga ID Library cocok. 24+12+9 entri manifest lolos ukuran dan SHA-256. Delapan skill lama identik.|
|M2|PASS terbatas|58 SHA dan tanggal commit melalui GitHub. 156 berkas terpilih, 100 cocok dengan hash Dot. Tujuh arsip utuh dari Library dicek CRC, hash dan prefix SHA. Pemeriksaan kode berbasis sampel, bukan sertifikasi keamanan.|
|M3|PASS cloud|12 file Markdown baru di /home/agent/.agents/skills/<nama>/SKILL.md. Tidak ada penggantian konfigurasi, daemon, plugin atau MCP baru.|
|M4|PASS|CLI Codex baru via stdio skills/list dengan CODEX_HOME uji, home pengguna yang sama. Dari 6 menjadi 18. Seluruh 12 nama unik, enabled, scope user dan path sesuai. Konflik pemasangan kedua ditolak. Rollback kembali 6, instal ulang kembali 18.|
|M4|PASS|12 prompt router dan sapaan negatif, integritas registry, bug penjumlahan, lima kasus otorisasi tiruan, handoff hash, log sintetis dan markup statis.|
|M4|FAIL|Profil cloud bawaan tidak dapat memulai proses CLI tambahan (read-only, broken pipe). debug prompt-input pada profil kosong terhambat bwrap NETLINK_ROUTE. Sandbox dipertahankan. Peluncur Chromium kehilangan /usr/lib/chromium/chromium.|
|M4|NOT_TESTED|Pemanggilan eksplisit dan otomatis oleh model, UI interaktif lima ukuran, Windows/WSL, token model, persistensi cloud setelah sesi, audit semua cabang dependensi.|
|M5|PASS GitHub privat|47/47 berkas commit abef2744114db35c2a7fc155b38f71c1e586f286 cocok dengan paket v1.1 setelah dibaca ulang melalui konektor. Router, registry dan seluruh 12 skill tersedia. Lihat HANDOFF.md.|

Log di 06_INSTALL_REPORT. Uji deteksi menggunakan proses sementara tanpa pemanggilan model. 05_EVALS/smoke.py memerlukan rg, Playwright Python serta browser lokal yang sesuai untuk bagian UI. Pemeriksaan statis hanya memeriksa elemen tombol, output, bahasa, fokus, viewport dan judul. Uji otorisasi tidak menyentuh layanan apa pun. Backup uji berada di ~/.agents/toolbox-backups/ pada cloud. Folder cloud sementara, simpan ZIP untuk penggunaan kembali.

## Sumber dan batasan

Master AI-Toolbox-Portable-v1.zip dari Dot. Registry disesuaikan untuk 01_SKILLS, router dan pengujian kata kunci ditinjau lalu digunakan kembali. Skrip setup dan discovery baru. Dua paket Global hanya sebagai pembanding. Semua berkas vendor tetap terpisah dari paket distribusi privat. Pedoman resmi https://developers.openai.com/codex/skills dan https://github.com/openai/plugins. https://github.com/openai/skills sudah ditandai deprecated. Lihat 03_REFERENCES/REVIEW.md untuk keterbatasan dan opsi yang ditahan. Tidak ada akses data bisnis atau deployment.
