# Pertemuan 3 - Permohonan Surat dan Dashboard

Lanjutan dari Pertemuan 2 (Hono + Cloudflare Workers + D1).

Tambahan:
- routes/surat.js        : ajukan surat (warga), lihat dan proses permohonan (admin)
- routes/statistik.js    : data ringkasan untuk dashboard admin
- database/schema_03.sql : tabel jenis_surat dan permohonan_surat
- public/surat.html          : form dan riwayat permohonan warga
- public/admin-surat.html    : kelola permohonan oleh admin
- public/dashboard.html      : dashboard statistik admin

Fitur: status permohonan (diproses, disetujui, ditolak) dan nomor surat otomatis saat disetujui.

Link: https://pelayanan-desa-p3.desa-s7972.workers.dev

Menjalankan di lokal:

    npm install
    npx wrangler d1 execute db_pelayanan_desa --local --file=./database/schema.sql
    npx wrangler d1 execute db_pelayanan_desa --local --file=./database/schema_03.sql
    buat file .dev.vars berisi JWT_SECRET=string_acak_anda
    npm run dev

Deploy:

    npm run deploy