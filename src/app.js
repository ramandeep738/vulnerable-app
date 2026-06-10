const express = require("express");
const cookieParser = require("cookie-parser"); // FIXED VULN-10
const rateLimit = require("express-rate-limit");
const { login, verifyToken } = require("./auth");
const usersRouter = require("./routes/users");
const commentsRouter = require("./routes/comments");
const filesRouter = require("./routes/files");
const { PORT } = require("../config");

const app = express();
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// FIXED VULN-7: rate limit login to 10 attempts per 15 min per IP
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

app.post("/login", loginLimiter, (req, res) => {
  const { username, password } = req.body;
  const token = login(username, password);
  if (!token) return res.status(401).render("login", { error: "Invalid credentials" });
  // FIXED VULN-9: httpOnly + sameSite prevent XSS token theft and CSRF
  res.cookie("token", token, { httpOnly: true, sameSite: "strict" });
  res.redirect("/dashboard");
});

app.get("/login", (req, res) => res.render("login", { error: null }));

app.get("/dashboard", (req, res) => {
  const payload = verifyToken(req.cookies?.token);
  if (!payload) return res.redirect("/login");
  const db = require("./db");
  const comments = db.prepare("SELECT * FROM comments").all();
  res.render("dashboard", { user: payload, comments });
});

app.use("/users", usersRouter);
app.use("/comments", commentsRouter);
app.use("/files", filesRouter);

// FIXED VULN-8: generic error response — no stack traces to client
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
