# AI Toolbox untuk Claude dan Claude Code

7 skill dari 12 skill toolbox, ditulis ulang untuk format Agent Skills Claude, plus CLAUDE.md global. Claude memilih skill sendiri dari `description`, jadi Smart Skill Router ChatGPT tidak dipasang di sini. Audit lengkap: [CLAUDE-AUDIT.md](CLAUDE-AUDIT.md).

| Skill | Claude Code | claude.ai / Duet |
|---|---|---|
| project-handoff | ya | ya |
| content-and-conversion | ya | ya |
| visual-product-design | ya | ya |
| source-governance | ya | opsional |
| engineering-debug | ya | tidak |
| web-quality | ya | tidak |
| secure-release | ya | tidak |

## A. Claude Code di Windows

Lokasi personal: `%USERPROFILE%\.claude\skills\<nama>\SKILL.md` dan `%USERPROFILE%\.claude\CLAUDE.md` (dimuat di semua proyek di laptop itu).

1. Ambil branch ini: `git clone -b claude-adapter https://github.com/najwaluthfiyas-cpu/ai-toolbox` (atau `git pull` lalu `git checkout claude-adapter` di clone yang sudah ada).
2. Buka PowerShell di folder `ai-toolbox\claude`.
3. Coba dulu tanpa mengubah apa pun:
   `powershell -ExecutionPolicy Bypass -File .\install.ps1 -DryRun`
4. Pasang:
   `powershell -ExecutionPolicy Bypass -File .\install.ps1`
   - Skill dengan nama sama dicadangkan dulu ke `%USERPROFILE%\.claude\backups\ai-toolbox-<waktu>`.
   - CLAUDE.md lama tidak ditimpa: blok `ai-toolbox` ditambahkan di akhir (atau diperbarui kalau sudah ada). Tambah `-SkipClaudeMd` kalau tidak mau menyentuhnya.
5. Uji: buka sesi Claude Code baru, ketik `/skills`. Lalu coba "tolong audit repo ini sebelum dipasang" dan lihat apakah source-governance dipakai.

Lepas: `powershell -ExecutionPolicy Bypass -File .\uninstall.ps1` (hanya skill bertanda `.ai-toolbox`). Tambah `-Restore` untuk mengembalikan skill dan CLAUDE.md dari cadangan terakhir.

## B. claude.ai, aplikasi Claude, dan Claude Duet

Syarat: **Settings > Capabilities > Code execution and file creation** menyala.

1. Ambil ZIP per skill dari folder `ai-toolbox-claude` (satu ZIP = satu folder skill berisi SKILL.md).
2. Buka claude.ai/plugins, klik **Add** lalu **Upload plugin**, pilih ZIP. Kalau menu masih bernama **Customize**: **Customize > Skills > + > Create skill > Upload a skill**.
3. Ulangi untuk tiap ZIP. Saran: unggah 3 dulu (project-handoff, content-and-conversion, visual-product-design). Skill engineering-debug, web-quality dan secure-release butuh repo dan terminal, jadi cukup di Claude Code.
4. Skill tersimpan di akun, jadi ikut di web, aplikasi HP, dan desktop. CLAUDE.md tidak berlaku di claude.ai; untuk itu isi "Instruksi pribadi" di Settings sudah memuat aturan yang sama.

Sumber: [Claude Code skills](https://code.claude.com/docs/en/skills), [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude).
