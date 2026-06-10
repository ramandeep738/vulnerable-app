const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { JWT_SECRET } = require("../config");
const db = require("./db");

function login(username, password) {
  // FIXED VULN-1a: parameterized query prevents SQL injection
  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);
  if (!user) return null;

  // FIXED VULN-5a: bcrypt hash comparison instead of plaintext
  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) return null;

  // FIXED VULN-5b: JWT now expires in 15 minutes
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "15m" });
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
