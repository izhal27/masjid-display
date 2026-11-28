const r = require('express').Router();
const db = require('../db');
const a = require('../auth');

r.get('/', (q, s) => s.json(db.prepare('SELECT id,username,role,must_change,created_at FROM users ORDER BY id').all()));

r.post('/', (q, s) => {
  const username = String(q.body?.username || '').trim().toLowerCase();
  const role = q.body?.role === 'admin' ? 'admin' : 'editor';
  if (!/^[a-z0-9_.-]{3,30}$/.test(username))
    return s.status(400).json({ error: 'Username 3-30 karakter: huruf kecil, angka, titik, strip, underscore' });
  if (db.prepare('SELECT 1 FROM users WHERE username=?').get(username))
    return s.status(409).json({ error: 'Username sudah dipakai' });
  const pw = a.randomPassword();
  a.createUser(username, pw, role, true);
  s.json({ username, tempPassword: pw });
});

r.post('/:id/reset', (q, s) => {
  const id = Number(q.params.id);
  if (id === q.user.id) return s.status(400).json({ error: 'Untuk akun sendiri, gunakan menu Akun' });
  const u = db.prepare('SELECT id,username FROM users WHERE id=?').get(id);
  if (!u) return s.status(404).json({ error: 'User tidak ditemukan' });
  const pw = a.randomPassword();
  a.setPassword(u.id, pw, true);
  s.json({ username: u.username, tempPassword: pw });
});

r.delete('/:id', (q, s) => {
  const id = Number(q.params.id);
  if (id === q.user.id) return s.status(400).json({ error: 'Tidak bisa menghapus akun sendiri' });
  db.prepare('DELETE FROM sessions WHERE user_id=?').run(id);
  db.prepare('DELETE FROM users WHERE id=?').run(id);
  s.json({ ok: true });
});

module.exports = r;
