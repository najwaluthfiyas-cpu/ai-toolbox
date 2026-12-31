---
name: secure-release
description: Memeriksa keamanan sebelum rilis atau deploy: hak akses, data pelanggan, rahasia, transaksi, dan cara rollback. Pakai saat Fauzan mau deploy, publish, menyerahkan situs ke klien, memakai Supabase/RLS, login, pembayaran, form, atau API key.
---

# Secure release

1. Tentukan batas kepercayaan: siapa boleh apa, data apa yang sensitif, mana staging dan mana produksi. Jangan ubah produksi tanpa izin Fauzan.
2. Otorisasi di sisi server per objek dan aksi (RLS Supabase), bukan hanya menyembunyikan menu. Validasi skema, escape teks, cegah XSS, CSRF, IDOR, transaksi ganda.
3. Rahasia: tidak ada service role key atau API key di kode browser atau repo. Cek dengan pencarian `.env`, `key`, `secret`, `token` di diff sebelum commit.
4. Preview dan publish dipisah. Persetujuan terikat ke revisi tertentu. Ada snapshot rollback yang sudah dicoba.
5. Uji: tanpa login, peran A dan B, URL langsung, input berbahaya, kirim ulang, dan pastikan tidak ada penulisan data yang tak disengaja.
6. Catat versi build, sumber, dan status deploy yang sebenarnya. Biaya layanan atau langkah yang tidak bisa dibatalkan ditanyakan dulu.
