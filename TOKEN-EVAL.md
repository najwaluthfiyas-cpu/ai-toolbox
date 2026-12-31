# Pengukuran lokal • 31 Desember 2026

Fixture sintetis berisi 3.000 baris OK dan satu ERROR. Sembilan percobaan per strategi di Linux, stdout dalam byte. Lihat 05_EVALS/smoke.py dan 06_INSTALL_REPORT/smoke.txt.

|Strategi|Perintah per percobaan|Byte|Median ms|Error ditemukan|
|---|---:|---:|---:|---:|
|Cetak seluruh log dengan Python|1|72.040|18,405|9/9|
|rg --no-config ERROR pada satu file|1|40|2,794|9/9|

Ini simulasi teknik context-budget. Perbedaan startup Python dan rg ikut terukur. Kata kunci sudah diketahui dan log sengaja repetitif. Hasil tidak mengukur penghematan token, biaya, durasi kerja agen atau kualitas diagnosis model. Jangan pangkas stack trace dan informasi sekitar kegagalan yang dibutuhkan. Token aktual dan perbandingan sesi model A/B berstatus NOT_TESTED. Untuk percobaan lanjutan gunakan prompt dan revisi sama pada dua sesi bersih, catat model, jumlah tool call, stdout, durasi, token aktual bila tersedia dan kelulusan tes.
