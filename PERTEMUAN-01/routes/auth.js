const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/database');

const router = express.Router();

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
    req.session.user = { id: user.id, nama: user.nama, role: user.role };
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
