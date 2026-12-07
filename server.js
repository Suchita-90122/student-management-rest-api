require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const studentRoutes = require("./routes/students");

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Student Management REST API is running." });
});

app.get("/api/health", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error(error);
    res.status(503).json({ status: "error", database: "disconnected" });
  }
});

app.use("/api/students", studentRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error." });
});

app.listen(PORT, () => {
  console.log(`Student Management API listening on http://localhost:${PORT}`);
});