Catatan: server.js dan config/database.js adalah versi Express lama.
Versi terbaru memakai Hono di src/index.js dan dideploy ke Cloudflare Workers.# Pertemuan 2 - Akun Warga

Tambahan dari pertemuan 1:
- routes/auth.js        : fungsi register
- middleware/auth.js    : requireLogin
- public/register.html  : form daftar akun
- public/warga.html + js/warga.js : halaman warga (sapaan)

Menjalankan: npm install, import SQL (sama seperti pertemuan 1), salin .env.example ke .env, npm run seed, npm run dev.
Coba daftar dengan NIK 3202010101900001.
