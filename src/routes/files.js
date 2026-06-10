const express = require("express");
const fs = require("fs");
const path = require("path");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

const UPLOADS_DIR = path.resolve(__dirname, "../../uploads");

// FIXED VULN-11: auth required
router.use(requireAuth);

// FIXED VULN-4: path traversal blocked by resolving and checking prefix
router.get("/read", (req, res) => {
  const { file } = req.query;
  const resolved = path.resolve(UPLOADS_DIR, file);

  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
    return res.status(400).json({ error: "Invalid file path." });
  }

  fs.readFile(resolved, "utf8", (err, data) => {
    if (err) {
      // FIXED VULN-8: no stack trace or internal detail sent to client
      return res.status(404).json({ error: "File not found." });
    }
    res.send(data);
  });
});

module.exports = router;
