const r = require('express').Router();
const db = require('../db');
const a = require('../auth');

const tries = new Map(); // pembatas percobaan login per IP
r.post('/login', (req, res) => {
  const t = tries.get(req.ip) || { n: 0, until: 0 };
  if (Date.now() < t.until) return res.status(429).json({ error: 'Terlalu banyak percobaan, coba lagi 5 menit lagi' });
  const { username = '', password = '' } = req.body || {};
  const u = db.prepare('SELECT * FROM users WHERE username=?').get(String(username).trim().toLowerCase());
  if (!u || !a.verify(String(password), u.pass_hash)) {
    if (++t.n >= 5) { t.until = Date.now() + 300000; t.n = 0; }
    tries.set(req.ip, t);
    return res.status(401).json({ error: 'Username atau password salah' });
  }
  tries.delete(req.ip);
  a.createSession(res, u.id);
  res.json({ ok: true, mustChange: !!u.must_change });
});

r.post('/logout', (req, res) => { a.destroySession(req, res); res.json({ ok: true }); });

r.get('/me', a.requireSession, (req, res) => {
  const { id, username, role, must_change } = req.user;
  res.json({ id, username, role, mustChange: !!must_change });
});

r.post('/password', a.requireSession, (req, res) => {
  const { current = '', next = '' } = req.body || {};
  const u = db.prepare('SELECT * FROM users WHERE id=?').get(req.user.id);
  if (!a.verify(String(current), u.pass_hash)) return res.status(400).json({ error: 'Password saat ini salah' });
  if (String(next).length < 8) return res.status(400).json({ error: 'Password baru minimal 8 karakter' });
  a.setPassword(u.id, String(next), false);
  a.createSession(res, u.id);
  res.json({ ok: true });
});

module.exports = r;
