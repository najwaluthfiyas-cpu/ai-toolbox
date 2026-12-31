# Keputusan adopsi dan bukti

Tanggal 31 Desember 2026. Buka REPO-CATALOG.csv untuk tautan commit, lalu cari nama yang sama di EVIDENCE.csv untuk hash dan path. Tanggal commit menunjukkan satu aktivitas pada pin, bukan jaminan pengelolaan aktif. Indikator kata di file hanya petunjuk lokasi. Ketidakhadiran kata tidak membuktikan tidak ada telemetry. Skor penyaringan 1–5 bersifat ordinal, biaya 5 paling berat. Manfaat menilai cakupan, kualitas mengukur kelengkapan sampel (README, lisensi, kode), efisiensi dan kompatibilitas mempertimbangkan runtime, keamanan menilai paparan pada cara pakai usulan, lisensi menilai kejelasan. Skor mengikuti kelas penggunaan dengan koreksi risiko. Tidak ada persetujuan komersial otomatis.

A hemat konteks, B agen, C desain, D editor, E multimedia, F pemasaran, G QA, H keamanan, I data, J infrastruktur. sharp/sharp dikoreksi ke lovell/sharp. sourcegraph/scip dialihkan ke scip-code/scip. Tambahan berupa glTF-Transform, Pa11y, ExcelJS dan Mermaid. GLOBAL hanya untuk 12 teks buatan Dot. 348 path skill awal ada di SKILL-LICENSES.csv. Enam bukti Apache spesifik folder hanya untuk referensi. Sisanya tertahan, termasuk skill yang mungkin mewarisi lisensi root. Untuk kandidat tambahan belum ada enumerasi seluruh skill atau audit transitif. Jangan menyalin source dari katalog.

## Pemeriksaan kode prioritas

- RTK Cargo.toml dan engine/LICENSE menunjukkan komponen Apache dan BUSL. Grant mengizinkan penggunaan produksi tertentu, dengan pembatasan penawaran sebagai layanan atau produk pihak ketiga. src/main.rs meneruskan eksekusi ke rtk::entry. Belum ada audit menyeluruh intersepsi atau telemetry. Gunakan pencarian terarah.
- ripgrep crates/core/flags/parse.rs memproses argumen serta konfigurasi. Gunakan rg --no-config -n -m 8 "simbol" src pada folder diizinkan. Hindari membaca semua file tersembunyi. Binary cloud yang sudah ada 15.2.0 berbeda dari pin riset.
- Claude-mem plugin/hooks/hooks.json memakai perintah shell, startup dan PostToolUse. README menjelaskan analitik bawaan dan sinkronisasi opsional. Superpowers hooks/hooks.json menjalankan session-start. Logo pendamping visual dapat mengambil aset jarak jauh berikut versi. Gunakan handoff Markdown terpisah.
- Playwright packages/playwright/cli.js memanggil parser CLI. playwright-mcp cli.js juga menangani instalasi browser. Jangan membuka profil nyata. axe-core lib/core/public/run.js menjalankan aturan terhadap konteks DOM. Lengkapi dengan keyboard dan fokus manual. Vitest mendelegasikan CLI, periksa konfigurasi proyek sebelum menjalankannya.
- OSV cmd/osv-scanner/main.go mengirim argumen ke dispatcher. Belum diverifikasi jalur koneksi penuh. Gitleaks cmd/root.go mendefinisikan redact dengan nilai awal 0. Tinjau konfigurasi dan matikan keluaran sensitif. Hanya fixture sintetis, tanpa credential.
- Netlify CLI package.json memicu scripts/postinstall.js yang memanggil generateAutocompletion. bin/run.js juga mengacu ke lokasi konfigurasi lokal. Wrangler dan Supabase memerlukan persetujuan target dan ruang izin. Jangan mengakses produksi.
- Snapshot tidak diekstrak. SNAPSHOT-SCAN.csv menghitung indikator statis, termasuk dua symlink web-quality-skills. Tidak ada executable dari sumber yang dijalankan. Tujuh ZIP tersimpan di cloud saja. Hash internal membuktikan konsistensi dan tidak menggantikan tanda tangan penerbit.

## Panduan ringkas

Untuk canvas simpan posisi dunia terpisah dari zoom. Gunakan xyflow untuk node dan Puck untuk blok konten jika kebutuhan membenarkan keduanya. Mulai CSS sebelum Three.js. Ukur frame dan ukuran model sebelum serta sesudah glTF-Transform. Untuk alur desain dokumentasikan token di Figma dan uji fokus komponen Radix. Untuk data cek tipe dan total di pandas atau DuckDB, jaga formula ExcelJS, uji buka ulang DOCX/PDF. Gunakan diagram Mermaid hanya dari teks tepercaya. Uji hak akses per objek dengan fixture sesuai ASVS. Untuk pemulihan, validasi backup pada instance terisolasi tanpa data produksi. PWA perlu uji offline, upgrade cache, draf dan pemulihan koneksi.

## Opsi yang memerlukan persetujuan khusus

Contoh berikut hanya untuk paket dengan versi dan integritas yang telah diperiksa kembali. Versi berasal dari manifest pada pin, ketersediaan rilis registry tidak diuji. Tidak ada izin menjalankan sekarang.

|Target|Perintah setelah persetujuan|Dampak|
|---|---|---|
|Lighthouse 13.9.1, Node ≥22.19|npx --yes lighthouse@13.9.1 http://localhost:4173 --output=json --output-path=./audit.json|unduh npm, browser dan laporan lokal, batasi URL|
|Playwright MCP 0.0.88, Node ≥20|npx --yes @playwright/mcp@0.0.88 --isolated|download dan kontrol browser, tolak akses profil pribadi|
|Wrangler 4.177.0|npx --yes wrangler@4.177.0 --version|npm dan eksekusi kode, tanpa deploy|
|Netlify CLI 27.33.0|npx --yes netlify-cli@27.33.0 --version|npm dan potensi postinstall, tetap HOLD|
|Gitleaks pada SHA katalog, setelah build terverifikasi|gitleaks dir ./fixtures --redact=100 --no-banner|baca file uji saja, tidak untuk riwayat pribadi|
|OSV pada SHA katalog dengan DB offline yang telah ditinjau|osv-scanner --offline ./fixtures|butuh DB, izin terpisah untuk update|

Semua opsi memerlukan audit lockfile, dependensi, dukungan Windows, lisensi dan tujuan sebelum persetujuan. Jangan memulai hook, server atau integrasi otomatis. Tidak ada klaim layanan cloud gratis tanpa batas.
