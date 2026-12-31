---
name: web-quality
description: Menguji website atau aplikasi web dengan bukti nyata: fungsi, tampilan responsif, aksesibilitas, performa, dan SEO. Pakai saat Fauzan minta cek, QA, audit, atau uji website (Pagi Farm, portofolio, situs klien) sebelum diserahkan atau diterbitkan.
---

# Web quality

1. Tetapkan kriteria lulus dulu. Jalankan typecheck, lint, tes unit, dan build yang tersedia.
2. Cek di browser pada lebar 320, 390, 768, 1280, 1440 px. Uji keyboard dan fokus, reduced motion, kontras, zoom 200%, sentuhan, dialog, navigasi, keadaan kosong dan error.
3. Performa: target LCP 2,5 dtk, INP 200 ms, CLS 0,1. Angka Lighthouse adalah lab, bukan data pengguna nyata, jadi sebut begitu. Gambar dan 3D dioptimasi dan di-lazy-load.
4. SEO halaman publik: judul dan deskripsi, heading semantik, rute bisa dirambah, canonical. Jangan terbitkan data draf.
5. Aksesibilitas target WCAG 2.2 AA. Skor otomatis bukan sertifikasi.
6. Laporkan PASS / FAIL / BELUM DIUJI dengan bukti (perintah, versi, tangkapan layar). Lulus build tidak sama dengan siap produksi, dan uji di HP fisik tetap dilakukan Fauzan.
