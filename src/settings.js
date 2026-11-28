const db = require('./db');

const DEFAULTS = {
  name: 'Masjid Al-Ikhlas', place: 'Suwawa, Gorontalo',
  lat: 0.5333, lng: 123.1, tz: 8, tzName: 'Asia/Makassar', tzLabel: 'WITA',
  fajr: 20, isha: 18, asr: 1, imsakGap: 10,
  adjust: { imsak: 0, subuh: 2, terbit: -2, dzuhur: 2, ashar: 2, maghrib: 2, isya: 2 },
  iqomah: {
    subuh: { on: true, min: 10 }, dzuhur: { on: true, min: 10 }, ashar: { on: true, min: 10 },
    maghrib: { on: false, min: 7 }, isya: { on: true, min: 10 }
  },
  jumatTanpaIqomah: true, alertMinutes: 5, afterIqomahSec: 90, alarmSeconds: 10, slideSeconds: 8,
  ticker: ['Selamat datang di masjid kami'],
  rotation: { mode: 'fullscreen', infoSeconds: 20, prayerSeconds: 40, focusMinutes: 10 },
  showKas: true, showActivities: true, iqomahScreenMinutes: 10,
  theme: { bg: '#0c2f2b', panel: '#10403a', ink: '#f4ecd6', dim: '#9fbdb2', gold: '#e0b64f',
    goldInk: '#1b1500', line: '#24574f', pos: '#8fe3a8', neg: '#ff9d8f' }
};

const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
function merge(a, b) {
  const o = { ...a };
  for (const k in b) o[k] = isObj(a[k]) && isObj(b[k]) ? merge(a[k], b[k]) : b[k];
  return o;
}
// Hanya terima key yang dikenal, dengan tipe yang sesuai
function clean(d, v) {
  if (Array.isArray(d)) return (Array.isArray(v) ? v : []).map(x => String(x).trim().slice(0, 200)).filter(Boolean).slice(0, 30);
  if (isObj(d)) {
    const o = {};
    for (const k in d) if (v && k in v) { const c = clean(d[k], v[k]); if (c !== undefined) o[k] = c; }
    return o;
  }
  if (typeof d === 'number') { const n = Number(v); return Number.isFinite(n) ? n : undefined; }
  if (typeof d === 'boolean') return !!v;
  return String(v).slice(0, 100);
}

function get() {
  const r = db.prepare("SELECT value FROM settings WHERE key='display'").get();
  return merge(DEFAULTS, r ? JSON.parse(r.value) : {});
}
function save(patch) {
  const c = clean(DEFAULTS, patch || {});
  if (c.theme) for (const k in c.theme) if (!/^#[0-9a-f]{6}$/i.test(c.theme[k])) delete c.theme[k];
  const next = merge(get(), c);
  db.prepare("INSERT INTO settings(key,value) VALUES('display',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value")
    .run(JSON.stringify(next));
  return next;
}

module.exports = { get, save };
