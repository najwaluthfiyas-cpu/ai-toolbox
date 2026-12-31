# Audit 12 skill untuk Claude (31 Des 2026, commit dasar 961f0a0)

Semua 12 skill berupa teks pendek tanpa skrip, jaringan, atau hook. Isinya tulisan sendiri dari toolbox, jadi tidak ada masalah lisensi pihak ketiga.

## Lolos (ditulis ulang: description berisi kapan dipakai, bahasa Indonesia, sesuai cara kerja Fauzan)
- project-handoff: inti alur kerja lintas AI (Claude, ChatGPT/Codex, Gemini).
- source-governance: Fauzan sering membawa repo baru; mencegah pemasangan installer/hook tanpa audit.
- engineering-debug: logika stok, kas, invoice untuk Pagi Farm dan NeedS. Claude Code saja.
- web-quality: QA situs sebelum diserahkan ke klien. Claude Code saja.
- secure-release: Supabase/RLS, rahasia, rollback. Claude Code saja.
- visual-product-design: diubah jadi peran peninjau dan penulis brief, karena gambar/3D dikerjakan ChatGPT atau Gemini.
- content-and-conversion: copy jualan yang jujur.

## Ditolak untuk Claude (tetap ada di repo untuk ChatGPT/Codex)
- context-budget: aturan yang selalu berlaku lebih tepat di CLAUDE.md daripada skill yang menunggu dipicu. Isinya dipindah ke bagian "Hemat kuota".
- research-evidence: tumpang tindih dengan skill bawaan deep-research dan instruksi pribadi Fauzan. Aturan intinya masuk CLAUDE.md.
- data-and-documents: tumpang tindih dengan skill bawaan xlsx, docx, pdf, pptx.
- integration-and-automation: terlalu umum; batasnya (tanpa MCP/hook tanpa izin) sudah ada di CLAUDE.md dan source-governance.
- spatial-motion: khusus kanvas 2,5D Pagi Farm yang kodenya dikerjakan ChatGPT. Bisa dipasang per proyek nanti (`.claude/skills/` di repo Pagi Farm) kalau Claude ikut menulis kodenya.
- Smart Skill Router dan tools/suggest.py: Claude memilih skill dari description, router tidak diperlukan.

## Batas
- Skrip PowerShell belum dijalankan di Windows (ditulis dan diperiksa di Linux tanpa PowerShell).
- Pemicu otomatis skill belum diuji di Claude Code maupun claude.ai.
