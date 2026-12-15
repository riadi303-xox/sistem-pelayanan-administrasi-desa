import { Hono } from 'hono';
import { requireLogin, requireAdmin } from '../middleware/auth.js';

const router = new Hono();

// DAFTAR jenis surat (semua yang sudah login)
router.get('/jenis', requireLogin, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM jenis_surat ORDER BY nama').all();
  return c.json(results);
});

// WARGA: ajukan permohonan
router.post('/', requireLogin, async (c) => {
  const user = c.get('user');
  if (user.role !== 'warga') {
    return c.json({ message: 'Hanya warga yang bisa mengajukan surat' }, 403);
  }

  const { jenis_surat_id, keperluan } = await c.req.json();
  if (!jenis_surat_id || !keperluan || !keperluan.trim()) {
    return c.json({ message: 'Jenis surat dan keperluan wajib diisi' }, 400);
  }

  const jenis = await c.env.DB.prepare('SELECT id FROM jenis_surat WHERE id = ?').bind(jenis_surat_id).first();
  if (!jenis) return c.json({ message: 'Jenis surat tidak ditemukan' }, 404);

  await c.env.DB
    .prepare('INSERT INTO permohonan_surat (user_id, jenis_surat_id, keperluan) VALUES (?, ?, ?)')
    .bind(user.id, jenis_surat_id, keperluan.trim())
    .run();

  return c.json({ message: 'Permohonan berhasil diajukan' });
});

// WARGA: lihat permohonan milik sendiri
router.get('/saya', requireLogin, async (c) => {
  const user = c.get('user');
  const { results } = await c.env.DB
    .prepare(`SELECT p.id, j.nama AS jenis, p.keperluan, p.status, p.catatan, p.nomor_surat, p.created_at
              FROM permohonan_surat p
              JOIN jenis_surat j ON j.id = p.jenis_surat_id
              WHERE p.user_id = ?
              ORDER BY p.id DESC`)
    .bind(user.id)
    .all();
  return c.json(results);
});

// ADMIN: lihat semua permohonan (filter ?status=diproses)
router.get('/', requireLogin, requireAdmin, async (c) => {
  const status = c.req.query('status') || '';
  const { results } = await c.env.DB
    .prepare(`SELECT p.id, j.nama AS jenis, p.keperluan, p.status, p.catatan, p.nomor_surat, p.created_at,
                     u.nama AS pemohon, pd.nik
              FROM permohonan_surat p
              JOIN jenis_surat j ON j.id = p.jenis_surat_id
              JOIN users u ON u.id = p.user_id
              LEFT JOIN penduduk pd ON pd.id = u.penduduk_id
              WHERE (? = '' OR p.status = ?)
              ORDER BY p.id DESC`)
    .bind(status, status)
    .all();
  return c.json(results);
});

// ADMIN: ubah status permohonan
router.put('/:id/status', requireLogin, requireAdmin, async (c) => {
  const id = c.req.param('id');
  const { status, catatan } = await c.req.json();

  if (!['diproses', 'disetujui', 'ditolak'].includes(status)) {
    return c.json({ message: 'Status tidak valid' }, 400);
  }

  const row = await c.env.DB
    .prepare(`SELECT p.id, p.nomor_surat, j.kode FROM permohonan_surat p
              JOIN jenis_surat j ON j.id = p.jenis_surat_id WHERE p.id = ?`)
    .bind(id)
    .first();
  if (!row) return c.json({ message: 'Permohonan tidak ditemukan' }, 404);

  // Nomor surat dibuat sekali, saat pertama kali disetujui
  let nomor = row.nomor_surat;
  if (status === 'disetujui' && !nomor) {
    const romawi = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
    const now = new Date();
    nomor = `${String(row.id).padStart(3, '0')}/${row.kode}/${romawi[now.getMonth()]}/${now.getFullYear()}`;
  }

  await c.env.DB
    .prepare(`UPDATE permohonan_surat
              SET status = ?, catatan = ?, nomor_surat = ?, updated_at = datetime('now')
              WHERE id = ?`)
    .bind(status, catatan || null, nomor, id)
    .run();

  return c.json({ message: 'Status permohonan diperbarui' });
});

export default router;