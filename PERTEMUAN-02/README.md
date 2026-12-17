# Pertemuan 2 - Akun Warga dan Deploy ke Cloudflare

Lanjutan dari Pertemuan 1. Aplikasi dimigrasikan dari Express ke Hono, dan dideploy ke Cloudflare Workers.

Teknologi: Hono, Cloudflare Workers, Cloudflare D1 (SQLite), JWT

Perubahan teknis:

| Sebelum | Sesudah |
|---|---|
| Express | Hono |
| MySQL | Cloudflare D1 (SQLite) |
| express-session | JWT di cookie httpOnly |
| bcrypt | bcryptjs |
| .env | .dev.vars (lokal) dan wrangler secret (online) |

Tambahan fitur:
- routes/auth.js        : register akun warga
- middleware/auth.js    : requireLogin dan requireAdmin
- public/register.html  : form daftar akun warga
- public/warga.html     : halaman warga (sapaan)

Aturan register: NIK harus sudah ada di data penduduk (diinput admin),
satu NIK hanya boleh punya satu akun, dan username tidak boleh kembar.

Link: https://pelayanan-desa.desa-s7972.workers.dev

Menjalankan di lokal:

    npm install
    npx wrangler d1 execute db_pelayanan_desa --local --file=./database/schema.sql
    buat file .dev.vars berisi JWT_SECRET=string_acak_anda
    npm run dev

Deploy:

    npm run deploy