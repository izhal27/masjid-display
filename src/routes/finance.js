module.exports = require('../crud')('finance', [
  { name: 'date', label: 'Tanggal', type: 'date' },
  { name: 'kind', label: 'Jenis', type: 'kind' },
  { name: 'amount', label: 'Jumlah', type: 'int' },
  { name: 'note', label: 'Keterangan' }
], 'date DESC, id DESC');
