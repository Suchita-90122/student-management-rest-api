const express = require("express");
const db = require("../config/db");

const router = express.Router();

// POST /api/students - register a student
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, course, year } = req.body;
    if (![name, email, phone, course, year].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ message: "All fields (name, email, phone, course, year) are required." });
    }

    const [result] = await db.execute(
      "INSERT INTO students (name, email, phone, course, year) VALUES (?, ?, ?, ?, ?)",
      [name.trim(), email.trim().toLowerCase(), phone.trim(), course.trim(), year.trim()]
    );

    const [rows] = await db.execute("SELECT * FROM students WHERE id = ?", [result.insertId]);
    return res.status(201).json({ message: "Student registered successfully.", student: rows[0] });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "A student with this email already exists." });
    }
    console.error(error);
    return res.status(500).json({ message: "Failed to register student." });
  }
});

// GET /api/students - retrieve all students
router.get("/", async (_req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM students ORDER BY id DESC");
    return res.json({ count: rows.length, students: rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to retrieve students." });
  }
});

// GET /api/students/:id - retrieve one student
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Invalid student ID." });

    const [rows] = await db.execute("SELECT * FROM students WHERE id = ?", [id]);
    if (!rows.length) return res.status(404).json({ message: "Student not found." });
    return res.json({ student: rows[0] });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to retrieve student." });
  }
});

// PUT /api/students/:id - update a student
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Invalid student ID." });

    const { name, email, phone, course, year } = req.body;
    if (![name, email, phone, course, year].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ message: "All fields (name, email, phone, course, year) are required." });
    }

    const [result] = await db.execute(
      "UPDATE students SET name = ?, email = ?, phone = ?, course = ?, year = ? WHERE id = ?",
      [name.trim(), email.trim().toLowerCase(), phone.trim(), course.trim(), year.trim(), id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Student not found." });

    const [rows] = await db.execute("SELECT * FROM students WHERE id = ?", [id]);
    return res.json({ message: "Student updated successfully.", student: rows[0] });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Another student already uses this email." });
    }
    console.error(error);
    return res.status(500).json({ message: "Failed to update student." });
  }
});

// DELETE /api/students/:id - delete a student
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Invalid student ID." });

    const [result] = await db.execute("DELETE FROM students WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ message: "Student not found." });
    return res.json({ message: "Student deleted successfully." });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to delete student." });
  }
});

module.exports = router;