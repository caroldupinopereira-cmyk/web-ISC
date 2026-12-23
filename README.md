# ISC — Prototipe website kampus

**Prototipe usulan — bukan situs resmi.** Konten demonstrasi dan ringkasan arsip 2017, dengan informasi yang belum dikonfirmasi ditandai `[ISI]`. Tidak untuk pengumpulan data pribadi.

## Struktur

- `web/`: aplikasi Next.js App Router, TypeScript, Tailwind CSS, Tetun–Portugis.
- `supabase/`: migrasi database, aturan RLS, pemeriksaan akses, dan data contoh.
- `files/`: kebutuhan proyek dan catatan sumber konten.

## Menjalankan

```sh
cd web
npm ci
npm run dev
```

Buka http://localhost:3000. Tetun adalah bahasa utama; Portugis tersedia melalui pemilih bahasa.

## Menghubungkan Supabase

Ikuti [panduan Supabase](supabase/README.md). Terapkan migrasi, jalankan pemeriksaan akses, lalu masukkan data contoh. Isi URL proyek dan publishable key di `web/.env.local` dengan mengacu pada `web/.env.example`. Jangan commit `.env.local`.

Tanpa konfigurasi, aplikasi menggunakan contoh lokal. Dengan konfigurasi lengkap, daftar dan detail konten membaca Supabase dari server. Login dan halaman admin terlindungi sudah disiapkan; ikuti [panduan akun admin](supabase/ADMIN-SETUP.md). Formulir tambah/ubah/hapus konten belum dibuat. Login akun nyata dan aturan RLS baru masih perlu diuji pada proyek Supabase.

## Pemeriksaan

Jalankan dari folder `web`:

```sh
npm run lint
npm run build
node --experimental-strip-types --test --test-isolation=none tests/posts-api.test.mjs
```

Tes adapter menggunakan Node.js yang mendukung TypeScript stripping (diuji dengan Node 26). Terjemahan Tetun masih draf dan perlu diperiksa penutur asli. Pemeriksaan visual HP ditunda.
