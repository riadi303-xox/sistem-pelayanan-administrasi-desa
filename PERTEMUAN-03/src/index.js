import { Hono } from 'hono';
import auth from '../routes/auth.js';
import penduduk from '../routes/penduduk.js';
import surat from '../routes/surat.js';

const app = new Hono();

// Routes API
app.route('/api/auth', auth);
app.route('/api/penduduk', penduduk);
app.route('/api/surat', surat);

// 404 untuk API
app.all('/api/*', (c) => c.json({ message: 'Endpoint tidak ditemukan' }, 404));

// Penanganan error umum
app.onError((err, c) => {
  console.error(err);
  return c.json({ message: 'Terjadi kesalahan pada server' }, 500);
});

export default app;