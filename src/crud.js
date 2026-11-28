// Pembuat route CRUD sederhana untuk tabel dengan field yang jelas
const { Router } = require('express');
const db = require('./db');

function clean(f, v) {
  v = v == null ? '' : String(v).trim();
  if (f.type === 'date') return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
  if (f.type === 'time') return v === '' || /^\d{2}:\d{2}$/.test(v) ? v : null;
  if (f.type === 'kind') return v === 'in' || v === 'out' ? v : null;
  if (f.type === 'int') { const n = Math.round(Number(v)); return n > 0 && n < 1e12 ? n : null; }
  return f.required && !v ? null : v.slice(0, 200);
}

module.exports = (table, fields, order) => {
  const r = Router();
  const cols = fields.map(f => f.name);
  const parse = body => {
    const vals = [];
    for (const f of fields) {
      const c = clean(f, body && body[f.name]);
      if (c === null) return { error: `Isian "${f.label}" tidak valid` };
      vals.push(c);
    }
    return { vals };
  };

  r.get('/', (q, s) => s.json(db.prepare(`SELECT * FROM ${table} ORDER BY ${order}`).all()));
  r.post('/', (q, s) => {
    const p = parse(q.body);
    if (p.error) return s.status(400).json({ error: p.error });
    const i = db.prepare(`INSERT INTO ${table}(${cols}) VALUES(${cols.map(() => '?')})`).run(...p.vals);
    s.json({ id: Number(i.lastInsertRowid) });
  });
  r.put('/:id', (q, s) => {
    const p = parse(q.body);
    if (p.error) return s.status(400).json({ error: p.error });
    db.prepare(`UPDATE ${table} SET ${cols.map(c => c + '=?')} WHERE id=?`).run(...p.vals, Number(q.params.id));
    s.json({ ok: true });
  });
  r.delete('/:id', (q, s) => {
    db.prepare(`DELETE FROM ${table} WHERE id=?`).run(Number(q.params.id));
    s.json({ ok: true });
  });
  return r;
};
