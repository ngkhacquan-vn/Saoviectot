import {
  getSessionUser,
  parseJsonBody,
  redisGet,
  redisSet,
} from './_lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const user = getSessionUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Chưa đăng nhập.' });
  }

  const stateKey = `bang_sao_ngoan:state:${user.id}`;

  if (req.method === 'GET') {
    try {
      const state = await redisGet(stateKey);
      if (!state) {
        return res.status(200).json({ exists: false });
      }
      return res.status(200).json({ exists: true, state });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = parseJsonBody(req);
      const state = body.state || body;
      await redisSet(stateKey, state);
      return res.status(200).json({ ok: true, updatedAt: state.updatedAt || Date.now() });
    } catch (err) {
      return res.status(400).json({ ok: false, error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
