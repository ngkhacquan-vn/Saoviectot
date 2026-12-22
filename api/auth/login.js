import {
  parseJsonBody,
  redisGet,
  setSessionCookie,
  verifyPassword,
} from '../_lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = parseJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Vui lòng nhập đầy đủ email và mật khẩu.' });
    }

    const userKey = `bang_sao_ngoan:user:email:${email}`;
    const user = await redisGet(userKey);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu chưa chính xác.' });
    }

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
    return res.status(500).json({ error: err.message || 'Lỗi đăng nhập.' });
  }
}
