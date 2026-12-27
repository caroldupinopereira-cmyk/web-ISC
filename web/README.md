# Prototipe ISC

Prototipe usulan — bukan situs resmi. Hanya data contoh.

## Menjalankan lokal

Jalankan dari folder web, dengan Node.js 20.9 atau lebih baru:

    npm ci
    npm run dev

Buka http://localhost:3000.

## Pemeriksaan

    npm run lint
    npm run build

## Status

Login tersedia di /tet/admin/login dan /pt/admin/login. Panel pengelolaan berita/pengumuman tersedia di /tet/admin dan /pt/admin, dengan form tambah, edit, dan konfirmasi hapus. Konfigurasi akun: `../supabase/ADMIN-SETUP.md`. Aktivasi migrasi CRUD dan pengujian akun nyata: `../supabase/CONTENT-ADMIN.md`.

Pembacaan Supabase dari server sudah disiapkan untuk berita, pengumuman, dan kegiatan. Catatan data lokal di bawah berlaku ketika kedua variabel Supabase kosong. Jika keduanya terisi, aplikasi membaca database; kegagalan tidak diganti diam-diam dengan contoh lokal. Panduan: `../supabase/README.md`. Integrasi dengan proyek asli dan RLS belum diuji karena proyek belum tersedia.

- Daftar dan detail kegiatan himpunan contoh tersedia di /tet/kegiatan dan /pt/kegiatan. Tanggal kegiatan, lokasi, dan penyelenggara memakai [ISI]; bukan pengumuman acara nyata. Data masih lokal.

- Daftar dan detail pengumuman contoh tersedia di /tet/pengumuman dan /pt/pengumuman. Semua diberi label demonstrasi, tanpa prasyarat atau tenggat resmi. Data masih lokal, belum terhubung Supabase; tanggal tetap [ISI].

- Daftar dan detail berita contoh tersedia di /tet/berita dan /pt/berita. Data berasal dari file terjemahan lokal; belum terhubung ke Supabase. Tanggal contoh tetap [ISI], dan semua berita diberi label demonstrasi. Pemilih bahasa mempertahankan slug berita.

- Next.js App Router, TypeScript, Tailwind CSS, ESLint.
- Halaman awal minimal dengan label prototipe dan metadata noindex.
- Teks terpisah di src/i18n/tet.json dan pt.json.
- Pemilih bahasa berupa tautan /tet dan /pt, tanpa JavaScript tambahan. Alamat / mengarah ke /tet.
- Terjemahan Tetun masih draf dan wajib diperiksa penutur asli.
- Warna sementara diambil sebagai perkiraan dari logo: biru muda, kuning, dan warna gelap. Berkas logo belum dipasang.
- Navigasi dan footer tersedia dalam dua bahasa, dengan halaman tujuan sementara profil, program studi, dan pendaftaran. Konten masih [ISI]. Pemilih bahasa mempertahankan halaman yang sedang dibuka.
- Label Indonesia mengikuti aturan proyek; konten belum tersedia memakai [ISI].
- Supabase belum diintegrasikan. .env.example berisi konfigurasi publik kosong.
- Rahasia hanya di .env.local, jangan di-commit.
- Aturan: ../AGENTS.md. Kebutuhan: ../files/PRD.md.
