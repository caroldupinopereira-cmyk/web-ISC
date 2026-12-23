# Aturan kerja untuk Codex

Baca `files/PRD.md` dulu. Kerjakan hanya Tahap 1.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, Supabase (Postgres + Auth).

## Cara kerja
- Jelaskan rencana singkat sebelum mengubah kode, tunggu persetujuan.
- Satu fitur per langkah, perubahan kecil.
- Setelah tiap langkah, jalankan `npm run lint` dan `npm run build`, lalu laporkan hasilnya.
- Jangan menambah library tanpa alasan.
- Jelaskan dalam Bahasa Indonesia.

## Keamanan
- Rahasia hanya di `.env.local`; jangan di-commit. Sediakan `.env.example`.
- Aktifkan Row Level Security di semua tabel.
- Cek hak admin di server, bukan hanya di tampilan.
- Validasi semua input.
- Jangan pakai data pribadi asli saat pengembangan.

## Konten
Jangan mengarang fakta tentang kampus. Tandai yang belum ada dengan [ISI].

## Mode prototipe
Ini prototipe usulan, bukan situs resmi. Pasang label "Prototipe usulan — bukan situs resmi" dan noindex di semua halaman. Hanya data contoh.

## Konteks ISC
Proyek untuk Instituto Superior Cristal, Dili. Teks antarmuka disimpan di file terjemahan terpisah (`tet`, `pt`), jangan ditulis langsung di komponen. Kompres gambar dan hemat JavaScript. Terjemahan Tetun harus diperiksa penutur asli.

