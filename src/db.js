const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");

const db = new Database(":memory:");

// FIXED VULN-5a: store bcrypt hashes, not plaintext passwords
const adminHash = bcrypt.hashSync("admin123", 10);
const aliceHash = bcrypt.hashSync("password", 10);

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
`);

db.prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)").run("admin", adminHash, "admin");
db.prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)").run("alice", aliceHash, "user");
db.prepare("INSERT INTO comments (author, body) VALUES (?, ?)").run("alice", "Hello world!");

module.exports = db;
