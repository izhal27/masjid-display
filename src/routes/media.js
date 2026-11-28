const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const db = require('../db');
const cfg = require('../config');
const r = express.Router();

const EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };
const magic = (b, t) => t === 'image/jpeg' ? b[0] === 0xff && b[1] === 0xd8
  : t === 'image/png' ? b.subarray(1, 4).toString() === 'PNG'
  : b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP';

r.get('/', (q, s) => s.json(db.prepare('SELECT * FROM media ORDER BY sort,id').all()));

r.post('/', express.raw({ type: Object.keys(EXT), limit: cfg.maxUploadMb + 'mb' }), (q, s) => {
  const t = q.headers['content-type'], b = q.body;
  if (!EXT[t] || !Buffer.isBuffer(b) || b.length < 12 || !magic(b, t))
    return s.status(400).json({ error: 'File harus gambar JPG, PNG, atau WebP' });
  const file = crypto.randomBytes(8).toString('hex') + EXT[t];
  fs.writeFileSync(path.join(cfg.uploadDir, file), b);
  const sort = db.prepare('SELECT COALESCE(MAX(sort),0)+1 n FROM media').get().n;
  const i = db.prepare('INSERT INTO media(file,title,caption,sort) VALUES(?,?,?,?)')
    .run(file, String(q.query.title || '').slice(0, 100), '', sort);
  s.json({ id: Number(i.lastInsertRowid), file });
});

r.put('/:id', (q, s) => {
  const b = q.body || {}, v = k => b[k] == null ? null : String(b[k]).slice(0, 150);
  db.prepare('UPDATE media SET title=COALESCE(?,title), caption=COALESCE(?,caption), sort=COALESCE(?,sort) WHERE id=?')
    .run(v('title'), v('caption'), b.sort == null ? null : Number(b.sort), Number(q.params.id));
  s.json({ ok: true });
});

r.delete('/:id', (q, s) => {
  const id = Number(q.params.id);
  const m = db.prepare('SELECT file FROM media WHERE id=?').get(id);
  if (m) {
    fs.rm(path.join(cfg.uploadDir, m.file), { force: true }, () => {});
    db.prepare('DELETE FROM media WHERE id=?').run(id);
  }
  s.json({ ok: true });
});

module.exports = r;
