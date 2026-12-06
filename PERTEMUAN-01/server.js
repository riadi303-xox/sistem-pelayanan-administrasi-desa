require('dotenv').config();

const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session login
app.use(session({
    secret: process.env.SESSION_SECRET || 'rahasia-desa',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 8 } // 8 jam
}));

// Folder tampilan website (public/index.html jadi halaman utama)
app.use(express.static(path.join(__dirname, 'public')));

// Routes API (pertemuan 1)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/penduduk', require('./routes/penduduk'));

// 404 untuk API
app.use('/api', (req, res) => {
    res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

// Penanganan error umum
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

// Menjalankan server setelah koneksi database dicek
db.query('SELECT 1')
    .then(() => {
        console.log('Database terhubung');
        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Gagal terhubung ke database:', err.message);
        process.exit(1);
    });
