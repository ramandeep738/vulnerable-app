const express = require("express");
const db = require("../db");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

// FIXED VULN-11: auth required on all user routes
router.use(requireAuth);

// FIXED VULN-1b: parameterized query prevents SQL injection
router.get("/search", (req, res) => {
  const { name } = req.query;
  const results = db.prepare("SELECT id, username, role FROM users WHERE username = ?").all(name);
  res.json(results);
});

// FIXED VULN-6: eval() removed entirely
router.post("/calc", (req, res) => {
  res.status(410).json({ error: "This endpoint has been removed." });
});

module.exports = router;
