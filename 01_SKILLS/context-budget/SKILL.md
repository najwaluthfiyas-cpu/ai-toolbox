---
name: context-budget
description: Menekan pemborosan konteks, token dan perubahan kode tanpa mengurangi ketelitian atau tes.
---

# context-budget

1. Identifikasi tugas, gunakan checkpoint aktual, satu tujuan dan satu baseline. Baca hanya AGENTS.md, status, relevan files/diff dan hasil tes, bukan repo penuh.
2. Pilih solusi terkecil yang benar, reuse code; hindari dependency baru, abstractions berlebihan dan menebak dari memori lama. Ukur before/after dengan bukti.
3. Gunakan git diff, rg, sed, targeted tests, keluaran terpotong hanya untuk data repetitif. Jangan menyembunyikan error, perintah kritis, exit code atau ketidakpastian. Simpan log asli untuk QA.
4. Jawaban ringkas alami, tulis code/ID/error verbatim; jangan membuat ringkasan lossy pada uang, security, kontrak, data ilmiah atau instruksi pengguna.
5. RTK/Caveman CLI adalah opsi tooling yang perlu audit binary, hook, lisensi dan telemetry. Jangan jalankan installer dari repositori. Laporan efisiensi harus berasal dari benchmark task sendiri, bukan klaim persentase vendor.
Sumber: https://github.com/DietrichGebert/ponytail ; https://github.com/JuliusBrussee/caveman ; https://github.com/rtk-ai/rtk .
