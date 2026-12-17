# Pertemuan 1 - Fondasi dan Data Penduduk

Isi: setup proyek, login admin, CRUD data penduduk.

Teknologi: Hono, Cloudflare Workers, Cloudflare D1 (SQLite), JWT

Fitur:
- Login admin (password disimpan sebagai hash bcrypt, sesi memakai JWT di cookie httpOnly)
- Tambah, lihat, cari (nama atau NIK), ubah, dan hapus data penduduk
- Validasi NIK 16 digit dan tidak boleh kembar
- Middleware requireLogin dan requireAdmin untuk membatasi akses

Struktur:
- src/index.js            : pintu masuk aplikasi
- routes/auth.js          : login, cek user, logout
- routes/penduduk.js      : CRUD data penduduk
- middleware/auth.js      : requireLogin dan requireAdmin
- database/schema.sql     : tabel penduduk dan users
- public/                 : halaman login dan halaman admin

Versi awal pertemuan ini memakai Express dan MySQL. Versi tersebut bisa dilihat lewat tag
`pertemuan-01-express`. Versi saat ini sudah dimigrasikan ke Hono.

Link: https://pelayanan-desa-p1.desa-s7972.workers.dev

Menjalankan di lokal:

    npm install
    npx wrangler d1 execute db_pelayanan_desa --local --file=./database/schema.sql
    buat file .dev.vars berisi JWT_SECRET=string_acak_anda
    npm run dev

Akun admin dibuat langsung di database oleh pengembang (password disimpan sebagai hash bcrypt).

Deploy:

    npm run deploy