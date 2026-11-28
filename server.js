const cfg = require('./src/config');
const auth = require('./src/auth');
const app = require('./src/app');

auth.bootstrapAdmin();
app.listen(cfg.port, '0.0.0.0', () => {
  console.log(`Tampilan TV : http://localhost:${cfg.port}/`);
  console.log(`Admin panel : http://localhost:${cfg.port}/admin`);
});
