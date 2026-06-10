const express = require("express");
const db = require("../db");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

// FIXED VULN-11: auth required on all comment routes
router.use(requireAuth);

// VULN-2 (XSS) is fixed in dashboard.ejs by switching to escaped output
router.post("/", (req, res) => {
  const { author, body } = req.body;
  db.prepare("INSERT INTO comments (author, body) VALUES (?, ?)").run(author, body);
  res.redirect("/dashboard");
});

router.get("/", (req, res) => {
  const comments = db.prepare("SELECT * FROM comments").all();
  res.json(comments);
});

module.exports = router;
