const STATE_KEY = 'bang_sao_ngoan_state';

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return { url, token };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const { url, token } = getRedisConfig();
  if (!url || !token) {
    return res.status(503).json({
      ok: false,
      error: 'Chưa cấu hình Upstash Redis (UPSTASH_REDIS_REST_URL / KV_REST_API_URL).',
    });
  }

  if (req.method === 'GET') {
    try {
      const response = await fetch(`${url}/get/${STATE_KEY}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        throw new Error(`Redis GET failed: ${response.status}`);
      }
      const data = await response.json();
      if (!data.result) {
        return res.status(200).json({ exists: false });
      }
      const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
      return res.status(200).json({ exists: true, state: parsed });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const state = body.state || body;
      const response = await fetch(`${url}/set/${STATE_KEY}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(state),
      });
      if (!response.ok) {
        throw new Error(`Redis SET failed: ${response.status}`);
      }
      return res.status(200).json({ ok: true, updatedAt: state.updatedAt || Date.now() });
    } catch (err) {
      return res.status(400).json({ ok: false, error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
