const express = require("express");
const coursesRouter = require("./routes/courses");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/courses", coursesRouter);

module.exports = app;
