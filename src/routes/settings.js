const r = require('express').Router();
const settings = require('../settings');

r.get('/', (q, s) => s.json(settings.get()));
r.put('/', (q, s) => s.json(settings.save(q.body)));

module.exports = r;
