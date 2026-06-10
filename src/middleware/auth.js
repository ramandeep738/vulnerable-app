const { verifyToken } = require("../auth");

function requireAuth(req, res, next) {
  const payload = verifyToken(req.cookies?.token);
  if (!payload) return res.status(401).json({ error: "Unauthorized" });
  req.user = payload;
  next();
}

module.exports = { requireAuth };
