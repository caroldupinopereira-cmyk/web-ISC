# Database prototipe ISC — awal Minggu 2

Status: koneksi baca dan pengujian publik dikonfirmasi pengguna. Migrasi serta tes SQL belum dieksekusi oleh agen pada database asli. Untuk login admin, lihat [ADMIN-SETUP.md](ADMIN-SETUP.md); migrasi admin baru masih perlu diterapkan dan diuji.

## Struktur

- `migrations/202612230001_create_posts.sql`: tabel konten berita, pengumuman, dan kegiatan.
- `tests/posts_access.sql`: pemeriksaan akses anon/authenticated menggunakan data contoh, diakhiri rollback.

Satu baris adalah satu versi bahasa. Kombinasi bahasa dan slug harus unik. Terjemahan Tetun dan Portugis dapat menggunakan slug yang sama. Tanggal publikasi memakai timestamptz. Isi konten berupa teks biasa; jangan gunakan HTML mentah ketika menampilkannya.

## Aturan akses

- RLS aktif sejak tabel dibuat.
- Pengunjung dan pengguna login biasa hanya membaca konten berstatus published dengan waktu terbit yang sudah tiba.
- Draf dan konten terjadwal tidak terlihat oleh keduanya.
- Keduanya tidak memiliki hak menambah, mengubah, menghapus, atau mengosongkan tabel.
- Hak admin dan pemeriksaan sesi di server dibuat pada Minggu 3. Login saja tidak memberi hak admin.
- Pemilik database/service role dapat melewati RLS; jangan gunakan service-role key untuk daftar konten publik atau mengirimkannya ke browser.

## Menyiapkan proyek pengembangan

1. Gunakan proyek Supabase khusus prototipe, tanpa data pribadi asli.
2. Terapkan file migrasi sekali melalui SQL Editor Supabase sebagai pemilik database. Jika tabel posts sudah ada, tinjau dahulu; migrasi sengaja berhenti saat nama tabel bentrok.
3. Jalankan `tests/posts_access.sql` di SQL Editor. Jika terjadi error, jalankan `rollback;` sebelum memperbaiki dan mencoba lagi.
4. Salin `web/.env.example` ke `web/.env.local`, lalu isi URL proyek dan publishable key melalui pengaturan API Supabase. Jangan commit .env.local atau membagikan rahasia di chat.

File environment sekarang dibaca oleh lapisan server aplikasi untuk daftar/detail berita, pengumuman, dan kegiatan. Migrasi ini tidak membuat akun admin dan tidak memasukkan konten ke database.

## Mengaktifkan pembacaan di aplikasi

1. Buat proyek Supabase pengembangan, lalu terapkan migrasi dan jalankan tes akses seperti di atas.
2. Ambil Project URL dan publishable key dari dialog Connect atau pengaturan API proyek.
3. Isi kedua variabel di `web/.env.local`. Gunakan URL berbentuk `https://nama-proyek.supabase.co` tanpa path, dan key berawalan `sb_publishable_`. Adapter ini khusus Supabase hosted; URL lokal/custom dan legacy key belum didukung.
4. Hentikan dan jalankan ulang server pengembangan. Untuk mode produksi, ulangi build karena variabel NEXT_PUBLIC disertakan saat build.
5. Untuk contoh awal, jalankan `seed-demo.sql` sekali melalui SQL Editor. File ini memasukkan 12 konten demonstrasi dua bahasa dan tidak menimpa baris yang sudah ada. published_at adalah waktu memasukkan contoh, bukan tanggal kegiatan nyata. Alternatifnya, tambahkan hanya data contoh melalui Table Editor sebagai pemilik database. Gunakan locale tet/pt, kind news/announcement/activity, status published, dan published_at yang sudah lewat. Draf tidak tampil. body adalah teks biasa dengan pemisah paragraf berupa baris kosong.
6. Buka `/tet/berita`, `/tet/pengumuman`, dan `/tet/kegiatan`; cek label sumber database, teks terbit, serta pergantian bahasa. Versi bahasa yang memakai slug sama akan terhubung; jika belum diterjemahkan, pemilih bahasa mengarah ke daftar pada bahasa tujuan.

Kedua variabel kosong berarti mode demo lokal. Salah satu variabel kosong, konfigurasi salah, API gagal, atau respons tidak valid menghasilkan pesan gagal memuat tanpa menampilkan rahasia dan tanpa fallback demo. Database kosong menghasilkan keadaan kosong. Aplikasi hanya mengirim permintaan baca menggunakan publishable key, dengan filter bahasa, jenis, status, dan waktu publikasi; RLS tetap menjadi pembatas akses database. Daftar dibatasi 50 publikasi terbaru, belum memakai paginasi.

Tanggal kegiatan, lokasi, dan penyelenggara masih [ISI] karena belum ada kolom khusus di skema awal. Seluruh konten tetap berlabel demonstrasi sesuai status prototipe.

Pengujian adapter tanpa database asli: dari `web`, jalankan `node --experimental-strip-types --test --test-isolation=none tests/posts-api.test.mjs` dengan Node.js yang mendukung TypeScript stripping (lingkungan pengembangan saat ini Node 26). Ini memakai respons API simulasi, bukan pengujian integrasi atau bukti bahwa RLS sudah bekerja pada proyek Supabase.

Validasi panjang teks, bahasa, jenis, status, slug, dan waktu publikasi diterapkan sebagai constraint database. Validasi input aplikasi tetap diperlukan saat formulir admin dibuat.

Referensi: https://supabase.com/docs/guides/database/postgres/row-level-security
