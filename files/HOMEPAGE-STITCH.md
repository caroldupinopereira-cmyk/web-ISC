# Beranda mengikuti ekspor Stitch

Halaman `/tet` dan `/pt` menggunakan susunan dan konten contoh dari
`instituto_superior_cristal_beranda_kampus/code.html` dalam ZIP pengguna.
Warna, ukuran teks, font, ikon, urutan bagian, foto dan jumlah kartu mengikuti
ekspor tersebut. Panjang terjemahan dapat mengubah pemenggalan baris.

Daftar teks sumber ada di `stitch-home-source.json`. Indeks daftar tersebut
dipakai oleh `homeDesign.copy` dalam `web/src/i18n/tet.json` dan `pt.json`.
Terjemahan Tetun masih memerlukan pemeriksaan penutur asli.

Beranda adalah demonstrasi statis agar isinya cocok dengan desain. Berita,
pengumuman, kegiatan, kontak, akreditasi, program dan tanggal di beranda berasal
dari contoh ZIP, bukan verifikasi informasi resmi ISC. Label prototipe, noindex,
dan keterangan contoh tetap ditampilkan. Halaman daftar/detail yang sudah ada
tetap menggunakan integrasi Supabase; perubahan database tidak mengubah kartu
contoh beranda pada langkah ini.

Formulir cepat hanya demonstrasi di browser. Tidak ada pengiriman, penyimpanan,
email, ataupun pembuatan akun. Pesan sesudah tombol ditekan menyatakan bahwa
tidak ada pendaftaran yang dikirim. Isian dinonaktifkan sebelum JavaScript siap.
Portal hanya menampilkan keterangan dalam pengembangan.

Komponen `admissions-tabs.tsx`, `student-portal-button.tsx`, CSS beranda lama,
dan terjemahan beranda yang tidak dipakai telah dihapus. Komponen bersama yang
masih dipakai halaman publik lain dan seluruh autentikasi/database dipertahankan.

Gambar disajikan dalam WebP. Font Alata, Instrument Sans, dan subset Material
Symbols disajikan lokal dalam WOFF2; lisensinya berada di `web/public/fonts`.
Tidak menggunakan script CDN atau menjalankan script dari ekspor HTML.

## Halaman fakultas

`/tet/program-studi` dan `/pt/program-studi` mengikuti desain daftar fakultas
dalam ZIP: empat kartu, 12 program, kategori, akreditasi, nama dekan contoh,
durasi semester dan kuota. Semua merupakan isi demonstrasi desain, bukan
informasi kampus yang sudah diverifikasi. Filter kategori memperbarui kartu
dan jumlah program. Tombol pendaftaran mengarah ke bagian pendaftaran beranda.
Header/footer dipakai bersama melalui `StitchPublicFrame`. Halaman detail
program yang sudah ada tetap tersedia; desain detail belum dirombak pada langkah ini.

## Pemisahan konten publik

Beranda tetap memakai contoh desain. Daftar/detail berita, pengumuman, dan kegiatan
memakai contoh Stitch hanya ketika Supabase belum dikonfigurasi. Saat Supabase
aktif, database menjadi satu-satunya sumber publikasi: hasil kosong tetap kosong,
dan publikasi yang dihapus atau menjadi draft tidak diganti contoh lokal.
Kesalahan koneksi ditampilkan sebagai kesalahan tanpa menampilkan contoh pengganti.
Daftar ikon yang sudah disertakan dalam font lokal ada di `material-symbols-icons.json`.

## Menu Portal

Menu utama, ikon portal pada bilah atas, dan mega-menu mengarah ke `/tet/portal`
atau `/pt/portal`. Halaman mengikuti susunan sembilan kartu dalam ZIP portal
`stitch_campus_website_redesign (3).zip`. Semua kartu bersifat statis dan menampilkan label dalam pengembangan. Tidak ada
kartu yang dapat diklik, termasuk portal mahasiswa dan dosen; tidak ada tombol masuk.
Tidak ada login mahasiswa/dosen, pembayaran, penyimpanan data atau layanan portal
yang diaktifkan. Logo/foto memakai aset contoh yang sudah tersedia.
