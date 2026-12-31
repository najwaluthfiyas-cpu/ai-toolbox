# Pembaruan dan pemulihan

Simpan ZIP versi aktif beserta SHA-256. Di folder paket yang digunakan saat instalasi, jalankan:

```powershell
py -3 -I setup.py verify
py -3 -I setup.py rollback
```

Rollback memindahkan 12 direktori paket yang cocok byte demi byte ke $HOME/.agents/toolbox-backups/<timestamp>. Tidak menghapus konfigurasi. Buka Codex baru dan cek /skills. Jika terdapat folder tambahan, tautan atau isi berubah, proses berhenti sebelum pemindahan. Simpan perubahan tersebut secara manual dan tinjau perbedaan. Jika I/O berhenti di tengah, periksa folder cadangan dan folder aktif sebelum memulihkan direktori yang hilang. Jangan menimpa isi yang ada.

Untuk kembali gunakan install lalu verify dari ZIP lama setelah konflik selesai. Saat upgrade, bandingkan file dan manifest dengan versi aktif di folder terpisah. Tinjau ulang instruksi, lisensi, hooks, izin dan jaringan. Uji dahulu di akun uji, rollback versi lama, pasang versi baru, cek deteksi, tes dan hasil. Jangan gunakan pembaruan otomatis atau force push.
