const express = require("express");
const db = require("../db");
const router = express.Router();

// VULN-2: Stored XSS — comment body saved and rendered without sanitization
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
