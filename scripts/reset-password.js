// Pakai jika lupa password semua admin:  npm run reset-password -- admin
const db = require('../src/db');
const auth = require('../src/auth');

const name = String(process.argv[2] || '').toLowerCase();
if (!name) { console.log('Pemakaian: npm run reset-password -- <username>'); process.exit(1); }
const u = db.prepare('SELECT id FROM users WHERE username=?').get(name);
if (!u) { console.log('User tidak ditemukan:', name); process.exit(1); }
const pw = auth.randomPassword();
auth.setPassword(u.id, pw, true);
console.log(`Password sementara untuk "${name}": ${pw}`);
console.log('Wajib diganti saat login berikutnya.');
