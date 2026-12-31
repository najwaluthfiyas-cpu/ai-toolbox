# Uji Smart Skill Router v2 · 31 Desember 2026

## Hasil
Pembanding: tools/suggest.py pada 961f0a07fa202d45357a98336066b88064fd9e6b. Di 40 contoh baru, kesamaan **seluruh daftar ID berurutan** dengan harapan: 12/40 pada helper lama, 40/40 pada helper baru. Contoh disusun untuk pengembangan, termasuk negasi dan frasa yang semula hilang. Ini uji regresi pada set yang diketahui, bukan estimasi akurasi dunia nyata atau persentase hemat token. Mode review dinilai terpisah di versi baru. Tes asli untuk 12 domain, sapaan dan integritas file tetap lulus.

| Permintaan | Helper sebelumnya | Hasil baru |
|---|---|---|
| Buat prompt Stitch untuk beranda dengan efek parallax, jangan deploy ke production | secure-release | visual-product-design + spatial-motion; larangan tetap diperhatikan |
| Tulis email tentang error API, bukan debug | engineering-debug + integration-and-automation | content-and-conversion sebagai lensa penulisan, bukan izin mengirim |
| Apa itu API? | integration-and-automation | direct |

## Menjalankan lokal dari akar repo
```text
python -B 05_EVALS/test_toolbox.py
python -B 05_EVALS/test_router_v2.py
python -B tools/suggest.py --explain "Buat prompt Stitch untuk beranda dengan efek parallax, jangan deploy ke production"
```

## Cara membaca
- direct = tidak ada sinyal kuat. Jika jelas tugas kompleks, baca maksud dan periksa registry; jangan memaksakan kecocokan.
- select = satu utama dan maksimal dua pendamping. deferred adalah kecocokan di luar anggaran tahap ini, bukan antrean eksekusi. Panggilan eksplisit memakai tanda dolar dan ID. Gunakan tanda kutip tunggal di PowerShell atau Bash agar dolar tidak diekspansi.
- review = skor teratas seri, ID tak dikenal, atau batas nol. Jangan anggap kandidat pertama pemenang. Pilih dari konteks. Bila timbul konsekuensi yang benar-benar berbeda dan tidak bisa ditentukan, klarifikasi.
- check_scope adalah peringatan kasar, termasuk untuk tindakan yang dilarang. Nilai false bukan izin. auto_execute selalu false. matched hanya frasa yang cocok, bukan salinan permintaan penuh.
- Bobot bukan probabilitas. Urutan sinyal: ID eksplisit, frasa hasil kerja dekat awal, kecocokan relevan yang tidak tumpang tindih. Sinyal lemah seperti “token” saja tidak cukup. Registry baru dapat menyumbang pemicu tanpa perubahan kode; untuk pengecualian khusus perlu uji tambahan.

## Batas
Bahasa Indonesia dan Inggris yang diuji tidak mewakili semua ungkapan. Penanganan kutipan, negasi, perintah majemuk dan subjek tulisan bersifat heuristik. Saran bisa melewatkan objek di dalam kutipan, salah membaca batas klausa atau konteks percakapan lama. Baca selalu permintaan asli. Jangan memakai skor ini sebagai gerbang otorisasi. CLI tidak memasang skill, menjalankan tindakan atau menghubungkan ChatGPT. Belum ada uji pemilihan otomatis model lintas akun/Windows atau pengukuran biaya.