import { getSessionUser } from '../_lib/auth.js';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const user = getSessionUser(req);
  if (!user) {
    return res.status(200).json({ authenticated: false, user: null });
  }
  return res.status(200).json({ authenticated: true, user });
}
