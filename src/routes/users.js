const express = require("express");
const db = require("../db");
const router = express.Router();

// VULN-1: SQL injection — user input concatenated directly into query
router.get("/search", (req, res) => {
  const { name } = req.query;
  const results = db.prepare(`SELECT id, username, role FROM users WHERE username = '${name}'`).all();
  res.json(results);
});

// VULN-6: eval() on user-supplied input
router.post("/calc", (req, res) => {
  const { expression } = req.body;
  try {
    const result = eval(expression); // dangerous eval
    res.json({ result });
  } catch (e) {
    res.status(400).json({ error: e.message }); // VULN-8: error detail leaked
  }
});

module.exports = router;
