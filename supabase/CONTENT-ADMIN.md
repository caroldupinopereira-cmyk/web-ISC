# Mengaktifkan tambah, ubah, dan hapus konten

Login dan tabel admin_users harus sudah berfungsi. Perubahan ini hanya mengelola berita dan pengumuman; kegiatan tetap menggunakan alur data sebelumnya.

## 1. Jalankan migrasi baru satu kali

1. Buka proyek Supabase yang sudah terhubung, lalu SQL Editor → New query.
2. Buka `supabase/migrations/202612230003_admin_posts_crud.sql` pada folder lokal proyek.
3. Salin seluruh isinya ke query baru, lalu Run. Jangan menjalankan ulang dua migrasi sebelumnya atau seed.
4. File ini menambah kolom version dan updated_at, trigger versi, serta policy baca/tulis berita dan pengumuman untuk anggota admin_users. Konten lama tidak dihapus.
5. Pada proyek pengembangan, jalankan `supabase/tests/posts_access.sql`, `supabase/tests/admin_access.sql`, dan `supabase/tests/posts_crud.sql` satu per satu di query terpisah. Seluruh fixture berada dalam transaksi rollback. Bila error muncul, jalankan `rollback;` dahulu dan periksa pesan error; jangan mematikan RLS.

Migrasi dan tes SQL belum dijalankan oleh agen pada Supabase asli. Jalankan sebagai pemilik proyek melalui SQL Editor. Pemeriksaan public baca/draf yang dikonfirmasi sebelumnya tetap perlu diulang setelah perubahan hak akses ini.

## 2. Buka panel

Jalankan website dari folder web dengan `npm run dev`, lalu masuk melalui `/tet/admin/login` atau `/pt/admin/login`. Panel mengikuti bahasa yang dipilih: `/tet/admin` hanya menampilkan konten Tetun, `/pt/admin` hanya konten Portugis, 20 baris per halaman. Pilihan bahasa konten pada formulir tetap tersedia untuk membuat pasangan terjemahan.

## 3. Tambah dan terbitkan

1. Klik tombol publikasi baru.
2. Pilih bahasa konten (Tetun/Portugis) dan jenis (berita/pengumuman).
3. Isi judul (maksimum 200 karakter), slug (maksimum 120), ringkasan (500), dan isi teks biasa (50 000).
4. Contoh slug: `contoh-berita-uji`. Gunakan huruf kecil a-z, angka, dan tanda hubung. Slug wajib unik pada bahasa tersebut, termasuk antara berita dan pengumuman. Gunakan slug sama untuk pasangan terjemahan.
5. Pilih draf untuk menyimpan tanpa tampil publik, atau terbit untuk menerbitkan.
6. Simpan. Panel menampilkan pesan berhasil; konten terbit tersedia di `/tet/berita` atau `/tet/pengumuman` sesuai bahasa dan jenisnya. Tidak perlu push GitHub atau menjalankan SQL lagi setiap mengubah konten.

Waktu publikasi pertama diisi otomatis; edit berikutnya mempertahankannya. Jika konten lama punya jadwal masa depan, waktunya tetap dipertahankan dan konten belum tampil publik sampai waktunya tiba. Formulir ini belum menyediakan pengubahan jadwal. Gunakan hanya konten demonstrasi, tanpa data pribadi asli.

## 4. Edit dan hapus

- Klik edit pada konten, ubah nilai yang diperlukan, lalu simpan. Bila gagal validasi, teks yang diajukan tetap tersedia di formulir. Mengubah bahasa, jenis atau slug mengubah lokasi publik konten; alamat lama tidak dialihkan otomatis.
- Untuk menghapus, klik hapus, periksa judul dan bahasa, centang konfirmasi, lalu tekan tombol hapus. Hanya versi bahasa itu yang dihapus. Panel tidak menyediakan undo.
- Bila ada pesan konflik, jangan mengirim ulang dengan menebak versi. Salin teks penting, kembali ke panel, lalu buka versi terbaru. Penghapusan dan penyimpanan dari halaman lama tidak boleh menimpa perubahan baru.

## 5. Uji dengan akun nyata

1. Buat berita uji sebagai draf: harus muncul di admin dan tidak muncul pada daftar/detail publik.
2. Ubah ke terbit: harus muncul publik. Ubah judul: judul publik ikut berubah setelah reload.
3. Buat terjemahan Portugis dengan slug sama dan pastikan pemilih bahasa mengarah ke detail yang sesuai.
4. Coba slug duplikat pada bahasa sama: tampil pesan kesalahan dan teks formulir tidak hilang.
5. Buka edit yang sama di dua tab; simpan tab pertama, lalu tab kedua: tab kedua harus ditolak dengan pesan konflik.
6. Hapus konten uji melalui halaman konfirmasi: konten menghilang dari panel dan publik. Jangan memakai data asli untuk tes ini.
7. Ulangi alur dengan pengumuman dan kedua bahasa antarmuka.
8. Tanpa login atau memakai akun nonadmin, halaman tambah/edit/hapus tidak boleh menampilkan formulir. Pencabutan keanggotaan harus memblokir aksi berikutnya.

## Pemeriksaan lokal

Dari web:

```sh
npm run lint
npm run build
node --experimental-strip-types --test --test-isolation=none tests/post-input.test.mjs tests/admin-access.test.mjs tests/posts-api.test.mjs
```

Tes lokal memakai data simulasi. Tes ini tidak menggantikan tes SQL/RLS dan alur simpan/hapus akun nyata di Supabase. Tidak ada secret/service-role key yang digunakan oleh panel. Pemeriksaan hak admin dilakukan pada setiap halaman terlindungi dan setiap Server Action; policy RLS tetap menjadi pembatas database.
