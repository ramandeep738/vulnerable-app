const Database = require("better-sqlite3");

const db = new Database(":memory:");

db.exec(`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user'
  );
  CREATE TABLE comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT,
    body TEXT
  );
  INSERT INTO users (username, password, role) VALUES ('admin', 'admin123', 'admin');
  INSERT INTO users (username, password, role) VALUES ('alice', 'password', 'user');
  INSERT INTO comments (author, body) VALUES ('alice', 'Hello world!');
`);

module.exports = db;
