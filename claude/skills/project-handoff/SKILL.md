---
name: project-handoff
description: Melanjutkan atau menyerahkan pekerjaan antar sesi dan antar AI (Claude, ChatGPT/Codex, Gemini) lewat checkpoint kecil. Pakai saat Fauzan bilang lanjutkan, handoff, pindah ke AI lain, bawa ke ChatGPT/Codex/Gemini, buat ringkasan untuk sesi berikutnya, atau saat membuka repo yang punya HANDOFF.md, AGENTS.md, STATUS.md atau BACKLOG.md.
---

# Project handoff

## Saat melanjutkan
1. Baca dulu yang ada: `git status`, branch, HEAD, perubahan belum di-commit, lalu HANDOFF.md / AGENTS.md / docs/STATUS.md proyek itu. Jangan reset, merge, atau menimpa kerja yang belum jelas pemiliknya.
2. Cocokkan klaim di handoff dengan keadaan nyata (SHA, file, hasil tes). Kalau beda, laporkan bedanya, jangan percaya catatan begitu saja.

## Saat menyerahkan
Tulis satu handoff per milestone, ringkas, dengan isi:
- Tujuan dan tugas (ID kalau ada).
- Keadaan sekarang: branch, SHA terakhir, file yang berubah.
- Hasil tes: PASS / FAIL / BELUM DIUJI, dengan perintahnya.
- Penghalang yang diketahui.
- Satu langkah berikutnya yang jelas.
- Status persetujuan Fauzan (apa yang sudah dan belum ia setujui).

## Aturan
- Satu AI menulis kode, AI lain meninjau. Kerja paralel memakai branch atau worktree terpisah.
- Handoff tinggal di proyek itu sendiri. Jangan mencampur data antar proyek (Pagi Farm, NeedS, PPSDM, TA), dan jangan menulis token, kata sandi, atau data klien.
- Untuk kasus sederhana tidak perlu plugin memori atau indeks graf. Tool seperti claude-mem, GitNexus (lisensi PolyForm Noncommercial, tidak untuk bisnis) dan Orca butuh audit dan izin dulu.
- Handoff untuk AI lain ditulis sebagai teks yang bisa langsung ditempel, tanpa tanda bahwa itu dari AI.
