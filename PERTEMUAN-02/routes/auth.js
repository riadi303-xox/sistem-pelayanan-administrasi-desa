import { Hono } from 'hono';
import { sign } from 'hono/jwt';
import { setCookie, deleteCookie } from 'hono/cookie';
import bcrypt from 'bcryptjs';
import { requireLogin } from '../middleware/auth.js';

const router = new Hono();

// REGISTER akun warga (NIK harus sudah ada di data penduduk)
router.post('/register', async (c) => {
  const { nik, username, password } = await c.req.json();

  if (!nik || !username || !password) {
    return c.json({ message: 'NIK, username, dan password wajib diisi' }, 400);
  }
  if (password.length < 6) {
    return c.json({ message: 'Password minimal 6 karakter' }, 400);
  }

  const penduduk = await c.env.DB.prepare('SELECT * FROM penduduk WHERE nik = ?').bind(nik).first();
  if (!penduduk) return c.json({ message: 'NIK tidak terdaftar di data penduduk desa' }, 404);

  const sudahAda = await c.env.DB.prepare('SELECT id FROM users WHERE penduduk_id = ?').bind(penduduk.id).first();
  if (sudahAda) return c.json({ message: 'NIK ini sudah memiliki akun' }, 400);

  const dipakai = await c.env.DB.prepare('SELECT id FROM users WHERE username = ?').bind(username).first();
  if (dipakai) return c.json({ message: 'Username sudah dipakai' }, 400);

  const hash = await bcrypt.hash(password, 10);
  await c.env.DB
    .prepare("INSERT INTO users (nama, username, password, role, penduduk_id) VALUES (?, ?, ?, 'warga', ?)")
    .bind(penduduk.nama, username, hash, penduduk.id)
    .run();

  return c.json({ message: 'Akun berhasil dibuat, silakan login' });
});

// LOGIN
router.post('/login', async (c) => {
  const { username, password } = await c.req.json();
  if (!username || !password) {
    return c.json({ message: 'Username dan password wajib diisi' }, 400);
  }

  const user = await c.env.DB.prepare('SELECT * FROM users WHERE username = ?').bind(username).first();
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return c.json({ message: 'Username atau password salah' }, 401);
  }

  const maxAge = 60 * 60 * 8; // 8 jam
  const token = await sign(
    { id: user.id, role: user.role, exp: Math.floor(Date.now() / 1000) + maxAge },
    c.env.JWT_SECRET
  );

  setCookie(c, 'token', token, {
    httpOnly: true,
    secure: new URL(c.req.url).protocol === 'https:',
    sameSite: 'Lax',
    path: '/',
    maxAge,
  });

  return c.json({
    message: 'Login berhasil',
    user: { id: user.id, nama: user.nama, role: user.role },
  });
});

// CEK SIAPA YANG SEDANG LOGIN
router.get('/me', requireLogin, async (c) => {
  const { id } = c.get('user');
  const user = await c.env.DB
    .prepare('SELECT id, nama, username, role, penduduk_id FROM users WHERE id = ?')
    .bind(id)
    .first();
  if (!user) return c.json({ message: 'Belum login' }, 401);
  return c.json({ user });
});

// LOGOUT
router.post('/logout', (c) => {
  deleteCookie(c, 'token', { path: '/' });
  return c.json({ message: 'Logout berhasil' });
});

export default router;