// Publik: dibaca oleh halaman tampilan TV (tanpa login)
const r = require('express').Router();
const db = require('../db');
const settings = require('../settings');

r.get('/', (q, res) => {
  const s = settings.get();
  const today = new Date(Date.now() + s.tz * 36e5).toISOString().slice(0, 10);
  const month = today.slice(0, 7) + '%';

  const activities = db.prepare('SELECT title,date,time,place FROM activities WHERE date>=? ORDER BY date,time LIMIT 8').all(today);
  const sum = db.prepare(`SELECT
      COALESCE(SUM(CASE WHEN kind='in' THEN amount ELSE -amount END),0) AS balance,
      COALESCE(SUM(CASE WHEN kind='in' AND date LIKE ? THEN amount END),0) AS monthIn,
      COALESCE(SUM(CASE WHEN kind='out' AND date LIKE ? THEN amount END),0) AS monthOut
    FROM finance`).get(month, month);
  const recent = db.prepare('SELECT date,kind,amount,note FROM finance ORDER BY date DESC, id DESC LIMIT 5').all();
  const slides = db.prepare('SELECT file,title,caption FROM media ORDER BY sort,id').all()
    .map(m => ({ src: '/uploads/' + m.file, title: m.title, caption: m.caption }));

  res.set('Cache-Control', 'no-store');
  res.json({ settings: s, activities, finance: { ...sum, recent }, slides });
});

module.exports = r;
