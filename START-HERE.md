# AI Toolbox 1.1 • mulai di Windows

Paket privat ini melanjutkan Dot Portable v1. Semua 12 SKILL.md dipertahankan. Tidak ada kode upstream yang perlu dipasang. Gunakan Python 3.9+ dan Codex CLI yang sudah dipercaya. Jangan menjalankan sebagai administrator.

1. Bandingkan SHA-256 ZIP dengan nilai di jawaban menggunakan Get-FileHash. Pilih Extract All ke folder pribadi baru. Buka folder AI-Toolbox, klik kanan ruang kosong, pilih Open in Terminal. Jangan menimpa instalasi lama.
2. Buka setup.py sebagai teks untuk meninjau operasi. Jalankan urutan berikut di PowerShell. Bila tersedia python alih-alih py, ganti “py -3” dengan “python”. Berhenti bila ada error. WSL punya home terpisah, gunakan hanya lingkungan tempat Codex berjalan.
   
   ```powershell
   py -3 -I setup.py audit
   py -3 -I setup.py install
   py -3 -I setup.py verify
   py -3 -I 05_EVALS/discovery.py
   ```

3. Audit menampilkan versi alat dan folder. Periksa /skills di Codex untuk nama lama, termasuk yang berasal dari plugin. Jika ada benturan, pertahankan versi lama. Instalasi hanya membuat folder baru di $HOME/.agents/skills. Skrip discovery meminta skills/list dari proses Codex lokal sementara, tanpa prompt model. Jika CLI atau kebijakan setempat berbeda, berhenti dan tinjau hasil. Jangan menyalin ke folder kedua.
4. Buka sesi Codex baru dan ketik /skills. Coba “$engineering-debug Diagnosis kenapa total string 10 dan 2 menjadi 102. Beri tes minimal, jangan ubah file.” Lalu coba tanpa nama skill. Pastikan Codex memang menyebut dan membaca skill yang dipilih. Verifikasi penggunaan otomatis terpisah dari deteksi.
5. Uji pemilihan lokal dengan python -B 05_EVALS/test_toolbox.py. Untuk saran manual gunakan python -B tools/suggest.py "uji website responsif". Tidak ada hook atau koneksi ke model dalam router ini.

## Lintas perangkat

Sasaran GitHub privat adalah najwaluthfiyas-cpu/ai-toolbox. Pastikan repo tersedia dan integrasi diberi akses baca sebelum memakai instruksi ChatGPT. Pada perangkat baru gunakan satu revisi yang sudah diverifikasi, unduh ZIP GitHub atau salin paket ini. Pertahankan LF seperti di .gitattributes. Ulangi verifikasi pada setiap perangkat. Tidak ada sinkronisasi otomatis.

Untuk ChatGPT web, Claude atau Gemini, berikan SMART-SKILL-ROUTER.md dan SKILL-REGISTRY.json melalui konektor yang diizinkan atau lampiran. Minta AI merangkum tujuan dan asumsi, membuka hanya satu skill utama serta maksimal dua pendamping, menguji premis dan melaporkan bukti. Jika tidak tersedia, lampirkan hanya SKILL.md terkait. Jangan lampirkan data klien atau riwayat. Folder 04_TEMPLATES hanya untuk disalin ke masing-masing proyek.

Lihat SETUP-REPORT.md, UPDATE-AND-ROLLBACK.md dan 03_REFERENCES/REVIEW.md. Dokumentasi resmi https://developers.openai.com/codex/skills dan https://github.com/openai/plugins
