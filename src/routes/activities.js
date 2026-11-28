module.exports = require('../crud')('activities', [
  { name: 'title', label: 'Nama kegiatan', required: true },
  { name: 'date', label: 'Tanggal', type: 'date' },
  { name: 'time', label: 'Jam', type: 'time' },
  { name: 'place', label: 'Tempat' },
  { name: 'note', label: 'Catatan' }
], 'date DESC, time');
