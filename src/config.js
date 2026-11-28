const path = require('path');
const root = path.join(__dirname, '..');
const dataDir = process.env.DATA_DIR || path.join(root, 'data');

module.exports = {
  port: +process.env.PORT || 3000,
  dataDir,
  uploadDir: path.join(dataDir, 'uploads'),
  publicDir: path.join(root, 'public'),
  sessionDays: 7,
  maxUploadMb: 6
};
