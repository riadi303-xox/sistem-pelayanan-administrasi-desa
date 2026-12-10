const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/database');

const router = express.Router();

// REGISTER akun warga
// Syarat: NIK harus sudah ada di data penduduk (diinput admin desa)
router.post('/register', async (req, res) => {
    const { nik, username, password } = req.body;

    if (!nik || !username || !password) {
        return res.status(400).json({ message: 'NIK, username, dan password wajib diisi' });
    }
    if (password.length < 6) {
        return res.status(400).json({ message: 'Password minimal 6 karakter' });
    }

    // 1. Cek NIK ada di data penduduk
    const [penduduk] = await db.query('SELECT * FROM penduduk WHERE nik = ?', [nik]);
    if (penduduk.length === 0) {
        return res.status(404).json({ message: 'NIK tidak terdaftar di data penduduk desa' });
    }

    // 2. Cek NIK belum punya akun
    const [sudahAda] = await db.query('SELECT id FROM users WHERE penduduk_id = ?', [penduduk[0].id]);
    if (sudahAda.length > 0) {
        return res.status(400).json({ message: 'NIK ini sudah memiliki akun' });
    }

    // 3. Cek username belum dipakai
    const [dipakai] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
    if (dipakai.length > 0) {
        return res.status(400).json({ message: 'Username sudah dipakai' });
    }

    // 4. Simpan akun (password di-hash dulu)
    const hash = await bcrypt.hash(password, 10);
    await db.query(
        'INSERT INTO users (nama, username, password, role, penduduk_id) VALUES (?, ?, ?, ?, ?)',
        [penduduk[0].nama, username, hash, 'warga', penduduk[0].id]
    );
    res.json({ message: 'Pendaftaran berhasil, silakan login' });
});

// LOGIN
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    // 1. Cari user berdasarkan username
    const [hasil] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    const user = hasil[0];

    // 2. Cocokkan password (password di database disimpan dalam bentuk hash)
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Username atau password salah' });
    }

    // 3. Simpan data user di session, artinya sudah login
    req.session.user = { id: user.id, nama: user.nama, role: user.role, penduduk_id: user.penduduk_id };
    res.json({ message: 'Login berhasil', user: req.session.user });
});

// LOGOUT
router.post('/logout', (req, res) => {
    req.session.destroy(() => res.json({ message: 'Logout berhasil' }));
});

// Cek siapa yang sedang login
router.get('/me', (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({ message: 'Belum login' });
    }
    res.json({ user: req.session.user });
});

module.exports = router;
