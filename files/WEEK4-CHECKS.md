# Catatan Minggu 4 — prototipe ISC

## Pemeriksaan otomatis

- `npm run check`: lint, 18 unit test dan build produksi lulus pada 27 Desember 2026.
- `npm audit --omit=dev`: 0 advisori kerentanan pada dependensi produksi, diperiksa 27 Desember 2026. Hasil audit bukan bukti aplikasi bebas masalah keamanan.
- `npm run test:smoke`: lulus pada build produksi lokal, 27 Desember 2026, dan URL publik Vercel, 28 Desember 2026. GET tanpa cookie memeriksa halaman kedua bahasa, label/noindex, robots.txt, 404, redirect, header keamanan, dan penolakan akses admin tanpa sesi.
- Sumber Supabase pada daftar berita/pengumuman/kegiatan dan tautan detail yang tersedia berhasil diperiksa pada kedua bahasa melalui URL publik, 28 Desember 2026.

## Batas yang masih perlu ditangani

- Proyek belum dinyatakan resmi atau selesai Tahap 1.
- Tampilan HP ditunda atas permintaan pengguna, sehingga persyaratan kenyamanan HP belum dinyatakan lulus.
- Terjemahan Tetun perlu diperiksa penutur asli.
- Tanggal pendirian masih memiliki dua versi di arsip; data terkini, izin aset dan kontak resmi belum dikonfirmasi.
- Koneksi Supabase, login, dan migrasi CRUD dilaporkan pengguna sudah aktif. Agen sudah memeriksa kolom versi, penyembunyian draf/jadwal mendatang dan penolakan baca tabel admin melalui API publik. Tes tulis RLS/akun nyata serta pencabutan admin harus tetap diverifikasi melalui checklist pengelolaan konten.
- Deployment HTTPS Vercel berhasil, 28 Desember 2026. Proyek web-isc di akun carol (Hobby), Root Directory web, Build Command npm run check, Install Command npm ci. Sumber aplikasi yang diuji: commit 36c7ec6.
- URL demo: https://web-isc-topaz.vercel.app/
- URL login admin: https://web-isc-topaz.vercel.app/tet/admin/login . Pengujian sesi akun admin dan operasi tulis pada deployment masih perlu dilakukan pemilik akun; smoke check hanya menguji akses tanpa sesi.

## Uji tiga orang

Gunakan sebutan penguji A/B/C, tanpa mencatat data pribadi asli.

| Penguji | Tanggal | Tugas | Hasil/masalah |
|---|---|---|---|
| A | [ISI] | Beranda, profil, program studi, ganti bahasa | [ISI] |
| B | [ISI] | Daftar/detail berita, pengumuman, kegiatan | [ISI] |
| C | [ISI] | Informasi pendaftaran, tautan, akses admin tanpa sesi | [ISI] |

Pengujian admin terpisah dilakukan oleh pemilik akun uji: tambah draf, terbitkan, edit, slug duplikat, konflik dua tab, hapus contoh, logout, dan penolakan akun nonadmin. Gunakan panduan `supabase/CONTENT-ADMIN.md`. Catat hasil nyata; jangan menandai selesai hanya karena build lulus.
