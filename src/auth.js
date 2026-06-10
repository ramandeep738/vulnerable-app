const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");
const db = require("./db");

function login(username, password) {
  // VULN-5: plain-text password comparison, no hashing
  const user = db.prepare(
    `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`
    // VULN-1: SQL injection in login query
  ).get();

  if (!user) return null;

  // VULN-5: no expiry set on JWT token
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
  return token;
}

function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

module.exports = { login, verifyToken };
