import crypto from 'node:crypto';
import {
  hashPassword,
  parseJsonBody,
  redisGet,
  redisSet,
  setSessionCookie,
} from '../_lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = parseJsonBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Vui lòng nhập tên hiển thị (tối thiểu 2 ký tự).' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Địa chỉ email không hợp lệ.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Mật khẩu cần tối thiểu 6 ký tự.' });
    }

    const userKey = `bang_sao_ngoan:user:email:${email}`;
    const existing = await redisGet(userKey);
    if (existing) {
      return res.status(409).json({ error: 'Email này đã được đăng ký. Vui lòng đăng nhập.' });
    }

    const user = {
      id: `local_${crypto.randomUUID()}`,
      name,
      email,
      picture: '',
      provider: 'email',
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    await redisSet(userKey, user);

    const publicUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      provider: 'email',
    };
    const rememberMe = body.rememberMe !== false;
    setSessionCookie(res, publicUser, rememberMe);
    return res.status(200).json({ ok: true, user: publicUser });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Lỗi đăng ký tài khoản.' });
  }
}
