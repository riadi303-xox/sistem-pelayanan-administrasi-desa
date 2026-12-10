// Halaman warga (pertemuan 2: baru menyapa user yang login)
(async () => {
    const user = await cekLogin('warga'); // kalau belum login, dikirim ke halaman login
    if (!user) return;
    document.getElementById('namaUser').textContent = user.nama;
    document.getElementById('sapaan').textContent = user.nama;
})();
