import { Hono } from 'hono';
import { requireLogin, requireAdmin } from '../middleware/auth.js';

const router = new Hono();

router.use('*', requireLogin, requireAdmin);

// LIHAT semua penduduk (cari berdasarkan nama atau NIK)
router.get('/', async (c) => {
  const cari = '%' + (c.req.query('cari') || '') + '%';
  const { results } = await c.env.DB
    .prepare('SELECT * FROM penduduk WHERE nama LIKE ? OR nik LIKE ? ORDER BY nama')
    .bind(cari, cari)
    .all();
  return c.json(results);
});

// LIHAT satu penduduk
router.get('/:id', async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM penduduk WHERE id = ?').bind(c.req.param('id')).first();
  if (!row) return c.json({ message: 'Data penduduk tidak ditemukan' }, 404);
  return c.json(row);
});

// TAMBAH penduduk
router.post('/', async (c) => {
  const d = await c.req.json();
  if (!d.nik || !d.nama) return c.json({ message: 'NIK dan nama wajib diisi' }, 400);
  if (d.nik.length !== 16) return c.json({ message: 'NIK harus 16 digit' }, 400);

  try {
    await c.env.DB
      .prepare(`INSERT INTO penduduk (nik, no_kk, nama, tempat_lahir, tanggal_lahir, jenis_kelamin,
        agama, status_perkawinan, pekerjaan, alamat, rt, rw)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(d.nik, d.no_kk, d.nama, d.tempat_lahir, d.tanggal_lahir, d.jenis_kelamin,
        d.agama, d.status_perkawinan, d.pekerjaan, d.alamat, d.rt, d.rw)
      .run();
    return c.json({ message: 'Data penduduk berhasil ditambahkan' });
  } catch {
    return c.json({ message: 'NIK sudah terdaftar' }, 400);
  }
});

// UBAH penduduk
router.put('/:id', async (c) => {
  const d = await c.req.json();
  if (!d.nik || !d.nama) return c.json({ message: 'NIK dan nama wajib diisi' }, 400);
  if (d.nik.length !== 16) return c.json({ message: 'NIK harus 16 digit' }, 400);

  try {
    const r = await c.env.DB
      .prepare(`UPDATE penduduk SET nik=?, no_kk=?, nama=?, tempat_lahir=?, tanggal_lahir=?,
        jenis_kelamin=?, agama=?, status_perkawinan=?, pekerjaan=?, alamat=?, rt=?, rw=? WHERE id=?`)
      .bind(d.nik, d.no_kk, d.nama, d.tempat_lahir, d.tanggal_lahir, d.jenis_kelamin,
        d.agama, d.status_perkawinan, d.pekerjaan, d.alamat, d.rt, d.rw, c.req.param('id'))
      .run();
    if (r.meta.changes === 0) return c.json({ message: 'Data penduduk tidak ditemukan' }, 404);
    return c.json({ message: 'Data penduduk berhasil diubah' });
  } catch {
    return c.json({ message: 'NIK sudah dipakai data lain' }, 400);
  }
});

// HAPUS penduduk
router.delete('/:id', async (c) => {
  try {
    const r = await c.env.DB.prepare('DELETE FROM penduduk WHERE id = ?').bind(c.req.param('id')).run();
    if (r.meta.changes === 0) return c.json({ message: 'Data penduduk tidak ditemukan' }, 404);
    return c.json({ message: 'Data penduduk berhasil dihapus' });
  } catch {
    return c.json({ message: 'Data tidak bisa dihapus karena masih dipakai akun' }, 400);
  }
});

export default router;