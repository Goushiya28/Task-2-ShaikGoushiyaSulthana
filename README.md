# DevTrack — Task Management Dashboard
**DecodeLabs Internship · Project 2 — **
*Author: Shaik Goushiya Sulthana*

---

## 📌 Project Overview

DevTrack is a full-stack task management dashboard built with:
- **Frontend** — HTML, CSS, vanilla JavaScript (Fetch API)
- **Backend**  — Node.js + Express.js REST API
- **Storage**  — Local `data/tasks.json` file (no database needed)

This project satisfies **DecodeLabs Project 2** requirements:
GET endpoint ✅ | POST endpoint ✅ | User input handling ✅ | Response handling ✅ | Validation ✅ | JSON responses ✅ | Frontend-backend integration ✅

---

## 📁 Project Structure

```
Task-2-ShaikGoushiyaSulthana/
├── server.js
├── package.json
├── package-lock.json
├── README.md
├── index.html
├── style.css
├── main.js
├── data/
│   └── tasks.json
└── Screenshots/
    ├── dashboard-home.png
    ├── create-task-form.png
    ├── task-created.png
    ├── task-added.png
    ├── task-history.png
    ├── server-running.png
    ├── api-get.png
    ├── api-post.png
    ├── tasks-json.png
    └── tasks-json2.png
```

---

## 🚀 How to Run

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Start the server
```bash
npm start
# Server runs at http://localhost:3000
```

### Step 3 — Open the dashboard
Visit **http://localhost:3000** in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| GET    | `/api/tasks`       | Get all tasks            |
| GET    | `/api/tasks/:id`   | Get one task by ID       |
| POST   | `/api/tasks`       | Create a new task        |
| PUT    | `/api/tasks/:id`   | Update an existing task  |
| DELETE | `/api/tasks/:id`   | Delete a task            |

---

## 📋 Task Schema

Each task stored in `data/tasks.json` has these fields:

```json
{
  "id":          "unique string (auto-generated)",
  "title":       "Task title (required)",
  "description": "Optional details",
  "category":    "Category name (required)",
  "priority":    "Low | Medium | High",
  "dueDate":     "YYYY-MM-DD or empty string",
  "status":      "Pending | In Progress | Completed",
  "createdAt":   "ISO 8601 timestamp",
  "updatedAt":   "ISO 8601 timestamp"
}
```

---

## ✅ Validation Rules

- **Title** — required; returns `400 Bad Request` if missing or empty
- **Category** — required; returns `400 Bad Request` if missing or empty
- All other fields have sensible defaults (priority → "Medium", status → "Pending")

---

## 📡 Example API Requests (with curl)

**Create a task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Study Express","category":"Learning","priority":"High","status":"Pending"}'
```

**Get all tasks:**
```bash
curl http://localhost:3000/api/tasks
```

**Update a task:**
```bash
curl -X PUT http://localhost:3000/api/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"status":"Completed"}'
```

**Delete a task:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/<id>
```

---

## 🛠️ Technologies Used

| Layer     | Technology            |
|-----------|-----------------------|
| Runtime   | Node.js               |
| Framework | Express.js            |
| Storage   | JSON file (fs module) |
| Frontend  | HTML + CSS + JS       |
| HTTP      | Fetch API             |

---

## 📸 Project Screenshots

### Dashboard Home
![Dashboard Home](Screenshots/dashboard-home.png)

### Create Task Form
![Create Task Form](Screenshots/create-task-form.png)

### Task Created Successfully
![Task Created](Screenshots/task-created.png)

### Task Added to Dashboard
![Task Added](Screenshots/task-added.png)

### Task History
![Task History](Screenshots/task-history.png)

### Server Running
![Server Running](Screenshots/server-running.png)

### GET API Test
![GET API](Screenshots/api-get.png)

### POST API Test
![POST API](Screenshots/api-post.png)

### Tasks JSON Storage
![Tasks JSON](Screenshots/tasks-json.png)

### Updated Tasks JSON
![Tasks JSON Updated](Screenshots/tasks-json2.png)

## 💡 Key Concepts Demonstrated

1. **REST API** — proper use of GET, POST, PUT, DELETE HTTP methods
2. **HTTP Status Codes** — 200 OK, 201 Created, 400 Bad Request, 404 Not Found
3. **JSON Request/Response** — `Content-Type: application/json`, `res.json()`
4. **Input Validation** — server-side checks before saving data
5. **Async/Await** — all frontend Fetch calls use `async/await`
6. **CRUD Operations** — Create, Read, Update, Delete all wired end-to-end
7. **File I/O** — Node.js `fs` module used as a simple JSON database
8. **CORS** — enabled so the browser can talk to the API
9. **Middleware** — `express.json()` and `cors()` used correctly
10. **Static File Serving** — `express.static()` serves the frontend

---

*DecodeLabs Internship · Project 2 · *
