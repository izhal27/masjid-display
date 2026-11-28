const crypto = require('crypto');
const db = require('./db');
const cfg = require('./config');
const COOKIE = 'sid';

const hash = pw => {
  const salt = crypto.randomBytes(16);
  return salt.toString('hex') + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
};
const verify = (pw, stored) => {
  const [s, h] = stored.split(':');
  const c = crypto.scryptSync(pw, Buffer.from(s, 'hex'), 64);
  return crypto.timingSafeEqual(c, Buffer.from(h, 'hex'));
};
const randomPassword = () => crypto.randomBytes(9).toString('base64url');

function createUser(username, pw, role = 'editor', mustChange = true) {
  db.prepare('INSERT INTO users(username,pass_hash,role,must_change) VALUES(?,?,?,?)')
    .run(username, hash(pw), role, mustChange ? 1 : 0);
}
function setPassword(id, pw, mustChange = false) {
  db.prepare('UPDATE users SET pass_hash=?, must_change=? WHERE id=?').run(hash(pw), mustChange ? 1 : 0, id);
  db.prepare('DELETE FROM sessions WHERE user_id=?').run(id); // paksa login ulang di semua perangkat
}

function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach(c => {
    const i = c.indexOf('=');
    if (i > 0) out[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1));
  });
  return out;
}
function createSession(res, userId) {
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(token, userId, Date.now() + cfg.sessionDays * 864e5);
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${cfg.sessionDays * 86400}`);
}
function destroySession(req, res) {
  const t = parseCookies(req)[COOKIE];
  if (t) db.prepare('DELETE FROM sessions WHERE token=?').run(t);
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; Max-Age=0`);
}

function loadUser(req, res, next) {
  const t = parseCookies(req)[COOKIE];
  req.user = null;
  if (t) {
    const r = db.prepare(`SELECT u.id,u.username,u.role,u.must_change,s.expires
      FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?`).get(t);
    if (r && r.expires > Date.now()) req.user = r;
  }
  next();
}
const requireSession = (req, res, next) => req.user ? next() : res.status(401).json({ error: 'Belum login' });
const requireLogin = (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'Belum login' });
  if (req.user.must_change) return res.status(403).json({ error: 'Ganti password terlebih dahulu', mustChange: true });
  next();
};
const requireAdmin = (req, res, next) =>
  req.user && req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Hanya untuk admin' });

function bootstrapAdmin() {
  db.prepare('DELETE FROM sessions WHERE expires < ?').run(Date.now());
  if (db.prepare('SELECT COUNT(*) n FROM users').get().n > 0) return;
  const username = (process.env.ADMIN_USER || 'admin').toLowerCase();
  const pw = process.env.ADMIN_PASS || randomPassword();
  createUser(username, pw, 'admin', true);
  console.log('==============================================');
  console.log(' Akun admin pertama dibuat');
  console.log(` username : ${username}`);
  console.log(` password : ${pw}   (wajib diganti saat login)`);
  console.log('==============================================');
}

module.exports = { hash, verify, randomPassword, createUser, setPassword, createSession, destroySession,
  loadUser, requireSession, requireLogin, requireAdmin, bootstrapAdmin };
