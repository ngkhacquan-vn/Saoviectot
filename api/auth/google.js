import { parseJsonBody, redisSet, setSessionCookie } from '../_lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return res.status(503).json({
      error: 'Chưa cấu hình GOOGLE_CLIENT_ID trên máy chủ Vercel.',
    });
  }

  try {
    const body = parseJsonBody(req);
    const credential = String(body.credential || '');
    if (!credential) {
      return res.status(400).json({ error: 'Thiếu mã xác thực từ Google.' });
    }

    // Verify Google ID Token via Google's official tokeninfo endpoint
    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );
    if (!verifyRes.ok) {
      return res.status(401).json({ error: 'Token Google không hợp lệ hoặc đã hết hạn.' });
    }
    const info = await verifyRes.json();

    if (info.aud !== clientId) {
      return res.status(401).json({ error: 'Token Google không khớp với ứng dụng này.' });
    }
    if (info.email_verified !== 'true' && info.email_verified !== true) {
      return res.status(401).json({ error: 'Email Google chưa được xác minh.' });
    }

    const publicUser = {
      id: `google_${info.sub}`,
      name: info.name || info.email.split('@')[0],
      email: info.email,
      picture: info.picture || '',
      provider: 'google',
    };

    await redisSet(`bang_sao_ngoan:user:${publicUser.id}`, {
      ...publicUser,
      lastLoginAt: new Date().toISOString(),
    });

    setSessionCookie(res, publicUser);
    return res.status(200).json({ ok: true, user: publicUser });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Lỗi đăng nhập Google.' });
  }
}
