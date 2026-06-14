// ============================================================
//  DevTrack — Backend API (server.js)
//  Built with Node.js + Express.js
//  Author : Shaik Goushiya Sulthana  |  DecodeLabs Project 2
// ============================================================

const express = require("express");
const fs      = require("fs");
const path    = require("path");
const cors    = require("cors");

const app  = express();
const PORT = 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(express.json());   // Parse incoming JSON request bodies
app.use(cors());           // Allow requests from the frontend (different origin)
app.use(express.static(__dirname)); // Serve index.html, style.css, main.js

// ── Path to our JSON "database" ────────────────────────────
const DATA_FILE = path.join(__dirname, "data", "tasks.json");

// ── Helper : Read tasks from file ──────────────────────────
function readTasks() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(raw);          // Returns an array of task objects
  } catch (err) {
    return [];                       // If file missing / corrupt → return empty array
  }
}

// ── Helper : Write tasks to file ───────────────────────────
function writeTasks(tasks) {
  // null, 2 → pretty-print the JSON so it's human-readable
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// ── Helper : Generate a unique string ID ───────────────────
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ═══════════════════════════════════════════════════════════
//  ROUTES
// ═══════════════════════════════════════════════════════════

// Home — just confirms the API server is running
app.get("/", (req, res) => {
  res.send("DevTrack API is running 🚀 — open index.html to use the dashboard.");
});

// ── GET /api/tasks ─────────────────────────────────────────
// Returns ALL tasks as a JSON array
app.get("/api/tasks", (req, res) => {
  const tasks = readTasks();
  res.status(200).json(tasks);
});

// ── GET /api/tasks/:id ────────────────────────────────────
// Returns ONE task by its id
app.get("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const task  = tasks.find(t => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  res.status(200).json(task);
});

// ── POST /api/tasks ────────────────────────────────────────
// Creates a NEW task and saves it to tasks.json
app.post("/api/tasks", (req, res) => {
  const { title, description, category, priority, dueDate, status } = req.body;

  // ── Validation ──────────────────────────────────────────
  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Title is required." });
  }

  if (!category || category.trim() === "") {
    return res.status(400).json({ message: "Category is required." });
  }

  // Build the new task object with all required fields
  const now     = new Date().toISOString();
  const newTask = {
    id:          generateId(),
    title:       title.trim(),
    description: (description || "").trim(),
    category:    category.trim(),
    priority:    priority  || "Medium",
    dueDate:     dueDate   || "",
    status:      status    || "Pending",
    createdAt:   now,
    updatedAt:   now
  };

  const tasks = readTasks();
  tasks.push(newTask);
  writeTasks(tasks);

  // 201 Created → standard HTTP code for a successful POST
  res.status(201).json({
    message: "Task created successfully.",
    task:    newTask
  });
});

// ── PUT /api/tasks/:id ─────────────────────────────────────
// Updates an EXISTING task (edit or mark complete)
app.put("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex(t => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found." });
  }

  // Merge existing fields with updated fields
  // updatedAt is always refreshed on every edit
  tasks[index] = {
    ...tasks[index],
    ...req.body,
    id:        tasks[index].id,       // Never let the client change the id
    createdAt: tasks[index].createdAt, // Never overwrite the original creation time
    updatedAt: new Date().toISOString()
  };

  writeTasks(tasks);

  res.status(200).json({
    message: "Task updated successfully.",
    task:    tasks[index]
  });
});

// ── DELETE /api/tasks/:id ──────────────────────────────────
// Permanently removes a task
app.delete("/api/tasks/:id", (req, res) => {
  const tasks    = readTasks();
  const filtered = tasks.filter(t => t.id !== req.params.id);

  if (filtered.length === tasks.length) {
    return res.status(404).json({ message: "Task not found." });
  }

  writeTasks(filtered);

  res.status(200).json({ message: "Task deleted successfully." });
});

// ── Start Server ───────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ DevTrack server running at http://localhost:${PORT}`);
  console.log(`📂 Task data stored in: ${DATA_FILE}`);
});
