const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

// VULN-4: Path traversal — no sanitization of user-supplied filename
router.get("/read", (req, res) => {
  const { file } = req.query;
  const filePath = path.join(__dirname, "../../uploads", file);
  // attacker can request ?file=../../config.js to read secrets
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      // VULN-8: full error object exposed to client
      return res.status(500).json({ error: err.message, stack: err.stack });
    }
    res.send(data);
  });
});

module.exports = router;
