# Menyiapkan login admin prototipe ISC

Panduan ini menyiapkan login dan daftar admin. Setelah login berhasil, ikuti [CONTENT-ADMIN.md](CONTENT-ADMIN.md) untuk migrasi dan fitur tambah, ubah, serta hapus berita/pengumuman. Jangan menjalankan ulang migrasi posts yang lama.

## 1. Tambahkan tabel admin

Di Supabase, buka SQL Editor dan buat query baru. Salin seluruh isi `migrations/202612230002_admin_access.sql`, lalu Run sekali. Tabel `admin_users` harus muncul di Table Editor. Jalankan `tests/admin_access.sql` untuk memeriksa RLS di proyek pengembangan; semua akun fixture dan perubahan dibatalkan dengan rollback. Jika tes gagal, jangan lanjutkan sebelum diperbaiki.

## 2. Buat akun uji admin

1. Buka Authentication → Users pada dashboard Supabase.
2. Pilih Add user / Create new user (nama tombol dapat berbeda).
3. Gunakan akun khusus pengujian dan password kuat yang disimpan sendiri. Jangan mengirim password ke chat atau memasukkannya ke kode/GitHub.
4. Untuk akun yang dibuat manual, pastikan email sudah dikonfirmasi; bila tersedia gunakan opsi Auto Confirm User. Tidak perlu membuat formulir pendaftaran publik.
5. Setelah akun dibuat, salin User UID/ID akun tersebut, bukan alamat email atau project ID.

## 3. Beri izin admin

1. Buka Table Editor → public → admin_users.
2. Pilih Insert row.
3. Isi kolom user_id dengan UID dari Authentication → Users. Biarkan created_at memakai nilai default.
4. Simpan. Hak ini hanya ditetapkan melalui dashboard oleh pemilik proyek; pengguna website tidak dapat mengangkat dirinya menjadi admin.

Jangan isi kolom ini dengan email, judul atau kata admin. Kolom user_id wajib berupa UID akun yang sudah dibuat.

Untuk mencabut hak, hapus baris keanggotaan akun itu dari admin_users melalui dashboard. Server memeriksa keanggotaan lagi pada permintaan berikutnya.

## 4. Jalankan website

URL dan publishable key tetap memakai `web/.env.local` yang sudah terhubung. Tidak diperlukan secret/service-role key atau password database. Dari folder web, jalankan npm install untuk memasang pustaka login baru, lalu npm run dev. Bila server masih berjalan, hentikan dengan Ctrl+C dahulu.

- Login Tetun: http://localhost:3000/tet/admin/login
- Login Portugis: http://localhost:3000/pt/admin/login
- Halaman terlindungi: http://localhost:3000/tet/admin

Masuk memakai akun uji yang sudah didaftarkan. Setelah berhasil, halaman admin menampilkan daftar konten; jika migrasi CRUD belum diterapkan, tampil pesan gagal memuat yang meminta pemeriksaan migrasi. Tombol keluar mengakhiri sesi browser ini.

## 5. Pemeriksaan nyata

- Tanpa login, buka /tet/admin: harus kembali ke halaman login tanpa menampilkan isi panel.
- Password salah: tampil pesan umum tanpa menampilkan detail akun.
- Akun Auth tanpa baris admin_users: login admin ditolak.
- Akun dengan baris admin_users: dapat masuk ke panel.
- Keluar, lalu buka ulang /tet/admin: akses ditolak.
- Cabut keanggotaan admin saat akun masih login, lalu muat ulang panel: akses ditolak.
- Uji kedua bahasa. Terjemahan Tetun masih perlu pemeriksaan penutur asli.

Proxy memperbarui cookie sesi hanya pada jalur admin. Server memvalidasi identitas melalui Supabase Auth getUser, lalu membaca keanggotaan dengan RLS. Respons admin memakai private/no-store. Kegagalan validasi atau query tidak pernah memberi akses admin. Pengelolaan konten nanti wajib memanggil pemeriksaan yang sama pada setiap Server Action.

Tes lokal: `node --experimental-strip-types --test --test-isolation=none tests/admin-access.test.mjs` dari web. Tes ini menggunakan client simulasi, bukan akun/proyek asli. SQL/RLS dan login akun nyata tetap harus diuji pada Supabase.
