# Publikasi prototipe ISC melalui Vercel dan GitHub

Target: demo usulan, bukan situs resmi. Tampilan HP masih ditunda. Publikasi tidak berarti seluruh syarat selesai Tahap 1 sudah terpenuhi; diperlukan uji minimal tiga orang dan pemeriksaan Tetun oleh penutur asli.

## Sebelum deploy

1. Jalankan `npm run check` dari folder web. Perintah ini menjalankan lint, 18 tes lokal, dan build.
2. Pastikan migrasi Supabase 001, 002, dan 003 sudah diterapkan sekali, RLS aktif, dan tes akses SQL dijalankan pada proyek pengembangan. Jangan menonaktifkan RLS agar login atau simpan berhasil.
3. Pastikan hanya konten contoh yang tersedia. Informasi yang belum dikonfirmasi tetap [ISI].
4. Pastikan commit terbaru sudah di-push ke repositori `caroldupinopereira-cmyk/web-ISC`. Vercel membangun kode di GitHub, bukan perubahan yang hanya tersimpan di komputer.

## Impor ke Vercel

1. Masuk ke dashboard Vercel menggunakan akun milikmu.
2. Pilih Add New → Project, lalu impor repositori GitHub `web-ISC`.
3. Bila diminta akses GitHub, pilih hanya repositori yang dibutuhkan. Pembuatan akun dan persetujuan akses dilakukan oleh pemilik akun.
4. Atur Root Directory menjadi `web`. Ini penting karena package.json aplikasi berada di dalam folder tersebut.
5. Framework Preset: Next.js. Node.js: 26.x, sesuai engines proyek dan runtime yang dipakai saat pengujian lokal.
6. Install Command: `npm ci`. Build Command: `npm run check`. Output Directory: biarkan bawaan Next.js; jangan memilih static export karena login dan pengelolaan konten membutuhkan server.
7. Tambahkan environment variables pada lingkungan yang akan dipakai:

   - `NEXT_PUBLIC_SUPABASE_URL`: Project URL hosted, misalnya https://ID-PROYEK.supabase.co.
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: publishable key berawalan sb_publishable_.

   Salin nilainya dari konfigurasi lokal milikmu atau dialog Connect Supabase. Jangan mengunggah .env.local, password database, secret key, atau service-role key. Tidak diperlukan token admin untuk pembacaan/pengelolaan konten; hak admin berasal dari sesi akun dan tabel admin_users.
8. Periksa pilihan akun/tim, proyek, lingkungan dan kemungkinan biaya pada layar, lalu deploy prototipe yang sudah disiapkan.
9. Jika mengubah environment setelah deploy, lakukan redeploy karena variabel NEXT_PUBLIC juga digunakan saat build.

Panduan provider: https://vercel.com/docs/monorepos dan https://vercel.com/docs/functions/runtimes/node-js/node-js-versions.

## Setelah mendapat URL HTTPS

- Buka URL deployment: beranda harus mengarah ke /tet, serta menampilkan label prototipe.
- Periksa Tetun dan Portugis, berita, pengumuman, kegiatan, serta tautan detail.
- Pastikan sumber konten menyebut database bila Supabase diaktifkan; pesan gagal memuat perlu diperbaiki sebelum dibagikan.
- Login lewat /tet/admin/login, buat satu konten contoh sebagai draf, terbitkan, edit, dan hapus melalui konfirmasi. Akun biasa atau tanpa login tidak boleh mengelola konten.
- Uji logout dan pencabutan keanggotaan admin. Tetap periksa hak akses pada server dan RLS, bukan hanya keberadaan tombol.
- Jalankan dari folder web: `npm run test:smoke -- https://ALAMAT-DEPLOYMENT.vercel.app`. Perintah hanya melakukan GET tanpa sesi, memeriksa halaman publik, penolakan akses admin tanpa sesi, robots.txt dan header keamanan. Jika deployment memakai proteksi akses Vercel, tes tanpa sesi akan ditolak oleh lapisan hosting; uji setelah masuk tanpa mematikan proteksi hanya untuk meluluskan tes.
- Metadata noindex, X-Robots-Tag, dan robots.txt tetap dipasang. Ini instruksi mesin pencari, bukan pengganti autentikasi atau jaminan situs tidak ditemukan.

Login saat ini memakai email/password tanpa OAuth, magic link atau alur reset password. Pengaturan Site URL/Redirect URLs baru perlu disesuaikan saat alur callback/email tersebut ditambahkan. Jangan menambahkan wildcard redirect luas untuk login password ini.

## Memperbarui dan memulihkan

Perubahan konten: simpan lewat panel admin; tidak perlu push/deploy ulang. Perubahan kode: lint/tes/build, commit, push; proyek Vercel yang terhubung GitHub dapat melakukan deploy otomatis sesuai pengaturan branch. Perubahan skema: migrasi terpisah yang ditinjau dan diuji dahulu.

Jika deploy baru bermasalah, gunakan fitur pemulihan deployment Vercel ke versi yang sudah diuji. Pemulihan kode tidak mengembalikan perubahan database atau konten yang sudah dihapus. Jangan menjalankan ulang migrasi lama sebagai cara rollback.
