const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const cfg = require('./config');

fs.mkdirSync(cfg.uploadDir, { recursive: true });
const db = new DatabaseSync(path.join(cfg.dataDir, 'masjid.db'));

db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, pass_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor', must_change INTEGER NOT NULL DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS sessions(
  token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS activities(
  id INTEGER PRIMARY KEY, title TEXT NOT NULL, date TEXT NOT NULL,
  time TEXT DEFAULT '', place TEXT DEFAULT '', note TEXT DEFAULT '');
CREATE TABLE IF NOT EXISTS finance(
  id INTEGER PRIMARY KEY, date TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('in','out')),
  amount INTEGER NOT NULL, note TEXT DEFAULT '');
CREATE TABLE IF NOT EXISTS media(
  id INTEGER PRIMARY KEY, file TEXT NOT NULL, title TEXT DEFAULT '',
  caption TEXT DEFAULT '', sort INTEGER DEFAULT 0);
`);

module.exports = db;
