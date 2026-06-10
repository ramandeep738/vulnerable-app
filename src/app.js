const express = require("express");
const { login, verifyToken } = require("./auth");
const usersRouter = require("./routes/users");
const commentsRouter = require("./routes/comments");
const filesRouter = require("./routes/files");
const { PORT } = require("../config");

const app = express();
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// VULN-7: no rate limiting on login endpoint
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const token = login(username, password);
  if (!token) return res.status(401).render("login", { error: "Invalid credentials" });
  res.cookie("token", token);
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

// VULN-8: global error handler exposes stack traces
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, stack: err.stack });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
