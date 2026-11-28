const express = require('express');
const path = require('path');
const cfg = require('./config');
const auth = require('./auth');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));
app.use(auth.loadUser);

app.use('/uploads', express.static(cfg.uploadDir, { maxAge: '7d' }));
app.use('/api/display', require('./routes/display'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/settings', auth.requireLogin, require('./routes/settings'));
app.use('/api/users', auth.requireLogin, auth.requireAdmin, require('./routes/users'));
app.use('/api/activities', auth.requireLogin, require('./routes/activities'));
app.use('/api/finance', auth.requireLogin, require('./routes/finance'));
app.use('/api/media', auth.requireLogin, require('./routes/media'));

app.use(express.static(cfg.publicDir));
app.get('/admin', (q, s) => s.sendFile(path.join(cfg.publicDir, 'admin.html')));
app.use('/api', (q, s) => s.status(404).json({ error: 'Tidak ditemukan' }));
app.use((err, q, s, n) => {
  if (!err.status || err.status >= 500) console.error(err);
  s.status(err.status || 500).json({ error: err.status && err.status < 500 ? err.message : 'Kesalahan server' });
});

module.exports = app;
