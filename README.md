# ISC — Prototipe website kampus

**Prototipe usulan — bukan situs resmi.** Konten demonstrasi dan ringkasan arsip 2017, dengan informasi yang belum dikonfirmasi ditandai `[ISI]`. Tidak untuk pengumpulan data pribadi.

Demo online: https://web-isc-topaz.vercel.app/ . Deployment dan pemeriksaan halaman publik berhasil pada 28 Desember 2026. Pengujian tiga orang, tinjauan Tetun, dan pemeriksaan visual HP masih belum selesai.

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

Tanpa konfigurasi, aplikasi menggunakan contoh lokal. Dengan konfigurasi lengkap, daftar dan detail konten membaca Supabase dari server. Login admin sudah dikonfirmasi pengguna. Panel tambah/ubah/hapus berita dan pengumuman tersedia; ikuti [panduan akun admin](supabase/ADMIN-SETUP.md) dan [aktivasi pengelolaan konten](supabase/CONTENT-ADMIN.md). Migrasi dan RLS CRUD baru serta alur tulis dengan akun nyata masih perlu diuji pada proyek Supabase.

## Pemeriksaan

Persiapan publikasi: [panduan Vercel](files/DEPLOY-VERCEL.md) dan [catatan Minggu 4](files/WEEK4-CHECKS.md). Root Directory di Vercel harus `web`; Node.js 26.x. Hosting belum berarti seluruh syarat selesai Tahap 1 terpenuhi.

Jalankan dari folder `web`:

```sh
npm run check
```

Tes adapter menggunakan Node.js yang mendukung TypeScript stripping (diuji dengan Node 26). Terjemahan Tetun masih draf dan perlu diperiksa penutur asli. Pemeriksaan visual HP ditunda.
