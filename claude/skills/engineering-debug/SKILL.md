---
name: engineering-debug
description: Mendiagnosis bug dan membuat perubahan kode kecil dengan tes regresi, tanpa membangun ulang kode yang sudah jalan. Pakai saat ada error, fitur rusak, hitungan salah (stok, kas, invoice, harga), tes gagal, atau Fauzan minta perbaiki atau tinjau logika bisnis di repo.
---

# Engineering debug

1. Pastikan repo, branch, diff saat ini, alur pengguna yang rusak, hasil yang diharapkan dan yang terjadi. Reproduksi dulu sebelum mengubah.
2. Cari simbol dengan `rg` atau `git grep` dan telusuri data yang mengalir. Baca bagian yang relevan saja, jangan memindai seluruh repo.
3. Pilih perubahan terkecil yang benar. Tambah tes yang gagal sebelum perbaikan kalau memungkinkan. Jangan melewati validasi atau cek hak akses.
4. Untuk logika stok, kas, atau invoice: cocokkan total, cegah transaksi ganda (idempoten), cek izin per peran dan edit bersamaan.
5. Jalankan tes yang terarah, lalu build atau tes integrasi yang relevan.
6. Laporkan PASS / FAIL / BELUM DIUJI, file yang berubah, risiko tersisa, dan cara membatalkan. Jangan deploy hanya karena bug sudah diperbaiki.
