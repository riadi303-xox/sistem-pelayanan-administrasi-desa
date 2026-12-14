import { getCookie } from 'hono/cookie';
import { verify } from 'hono/jwt';

export const requireLogin = async (c, next) => {
  const token = getCookie(c, 'token');
  if (!token) return c.json({ message: 'Silakan login terlebih dahulu' }, 401);
  try {
    const payload = await verify(token, c.env.JWT_SECRET, 'HS256');
    c.set('user', payload);
  } catch {
    return c.json({ message: 'Sesi tidak valid, silakan login ulang' }, 401);
  }
  await next();
};

export const requireAdmin = async (c, next) => {
  if (c.get('user')?.role !== 'admin') {
    return c.json({ message: 'Hanya admin yang boleh mengakses' }, 403);
  }
  await next();
};