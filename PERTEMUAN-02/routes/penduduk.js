const express = require('express');
const db = require('../config/database');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Semua halaman di file ini hanya boleh dibuka admin
router.use(requireAdmin);

// LIHAT semua penduduk (bisa dicari berdasarkan nama atau NIK)
router.get('/', async (req, res) => {
    const cari = '%' + (req.query.cari || '') + '%';
    const [hasil] = await db.query(
        'SELECT * FROM penduduk WHERE nama LIKE ? OR nik LIKE ? ORDER BY nama',
        [cari, cari]
    );
    res.json(hasil);
});

// TAMBAH penduduk baru
router.post('/', async (req, res) => {
    const d = req.body;

    if (!d.nik || !d.nama) {
        return res.status(400).json({ message: 'NIK dan nama wajib diisi' });
    }
    if (d.nik.length !== 16) {
        return res.status(400).json({ message: 'NIK harus 16 digit' });
    }

    try {
        await db.query(
            `INSERT INTO penduduk (nik, no_kk, nama, tempat_lahir, tanggal_lahir, jenis_kelamin,
                agama, status_perkawinan, pekerjaan, alamat, rt, rw)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [d.nik, d.no_kk, d.nama, d.tempat_lahir, d.tanggal_lahir, d.jenis_kelamin,
             d.agama, d.status_perkawinan, d.pekerjaan, d.alamat, d.rt, d.rw]
        );
        res.json({ message: 'Data penduduk berhasil ditambahkan' });
    } catch (err) {
        res.status(400).json({ message: 'NIK sudah terdaftar' });
    }
});

// UBAH data penduduk
router.put('/:id', async (req, res) => {
    const d = req.body;

    try {
        await db.query(
            `UPDATE penduduk SET nik=?, no_kk=?, nama=?, tempat_lahir=?, tanggal_lahir=?,
                jenis_kelamin=?, agama=?, status_perkawinan=?, pekerjaan=?, alamat=?, rt=?, rw=?
             WHERE id=?`,
            [d.nik, d.no_kk, d.nama, d.tempat_lahir, d.tanggal_lahir, d.jenis_kelamin,
             d.agama, d.status_perkawinan, d.pekerjaan, d.alamat, d.rt, d.rw, req.params.id]
        );
        res.json({ message: 'Data penduduk berhasil diperbarui' });
    } catch (err) {
        res.status(400).json({ message: 'NIK sudah terdaftar' });
    }
});

// HAPUS penduduk
router.delete('/:id', async (req, res) => {
    await db.query('DELETE FROM penduduk WHERE id = ?', [req.params.id]);
    res.json({ message: 'Data penduduk berhasil dihapus' });
});

module.exports = router;
