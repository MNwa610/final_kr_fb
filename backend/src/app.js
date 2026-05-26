const express = require("express");
const cors = require("cors");

const { authRouter } = require("./routes/auth.routes");
const { adminRouter } = require("./routes/admin.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  return res.json({ ok: true });
});

app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);

// Generic error handler (so controllers can just throw/forward).
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  // Keep response generic to avoid leaking internals.
  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

module.exports = { app };

