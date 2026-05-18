# Task Manager — MERN CRUD

A complete, end-to-end CRUD web application for managing tasks. Built with **MongoDB, Express, React (Vite) and Node.js**, styled with **Tailwind CSS**, with light/dark mode, search & filter, and a responsive table/card UI.

## Features

- **Full CRUD** for tasks (title, description, status, due date)
- REST API with proper status codes, validation and error handling
- Mongoose schema with required/length/enum/date validation
- Reusable React components, functional + hooks only
- Search by title and filter by status (server-side)
- Loading, empty and error states everywhere
- Delete with accessible confirmation modal
- Inline success / error flash messages
- Light & dark mode (persists in `localStorage`, respects system preference)
- Mobile-friendly: table on desktop, stacked cards on small screens

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express 4, Mongoose 8
- **Database:** MongoDB (local or Atlas)
- **Tooling:** dotenv, cors, nodemon

## Project structure

```
Amtush did project/
├── backend/
│   ├── config/db.js
│   ├── controllers/taskController.js
│   ├── middleware/
│   │   ├── asyncHandler.js
│   │   └── errorHandler.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  (Navbar, TaskTable, TaskForm, ConfirmDialog, …)
│   │   ├── pages/       (HomePage, CreatePage, EditPage)
│   │   ├── services/api.js
│   │   ├── context/ThemeContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── index.html
│   ├── .env.example
│   └── package.json
└── README.md
```

## Prerequisites

- **Node.js 18+** and npm
- **MongoDB** — either a local instance (`mongod` on `mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

## 1. Install

From the project root:

```bash
# Backend
cd backend
npm install
cp .env.example .env   # Windows: copy .env.example .env

# Frontend (open a new terminal)
cd ../frontend
npm install
```

Open `backend/.env` and adjust `MONGO_URI` if you're not using local MongoDB on the default port.

## 2. Run

You need **two terminals** — one for the API, one for the React app.

**Terminal 1 — backend (port 5000):**

```bash
cd backend
npm run dev
```

You should see:

```
MongoDB connected
Server on :5000
```

**Terminal 2 — frontend (port 5173):**

```bash
cd frontend
npm run dev
```

Then open <http://localhost:5173> in your browser.

The Vite dev server proxies `/api/*` calls to `http://localhost:5000`, so no extra configuration is needed.

### Production build (frontend)

```bash
cd frontend
npm run build
npm run preview
```

## API reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint          | Description                                  |
| ------ | ----------------- | -------------------------------------------- |
| GET    | `/health`         | Health check                                 |
| GET    | `/tasks`          | List tasks. Query: `search`, `status`        |
| GET    | `/tasks/:id`      | Get one task                                 |
| POST   | `/tasks`          | Create a task                                |
| PUT    | `/tasks/:id`      | Update a task                                |
| DELETE | `/tasks/:id`      | Delete a task                                |

### Task schema

```json
{
  "_id": "ObjectId",
  "title": "Buy groceries",          // required, 2–120 chars
  "description": "Milk, eggs, bread", // optional, ≤1000 chars
  "status": "pending",                // pending | in-progress | done
  "dueDate": "2026-06-01T00:00:00.000Z", // optional ISO date
  "createdAt": "…",
  "updatedAt": "…"
}
```

### Example: create a task

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","status":"pending"}'
```

### Validation errors

Invalid input returns `400` with field-level details:

```json
{
  "message": "Validation failed",
  "fields": { "title": "Title is required" }
}
```

The frontend surfaces these inline beneath the relevant form field.

## Environment variables

### `backend/.env`

| Variable        | Default                                   | Description                            |
| --------------- | ----------------------------------------- | -------------------------------------- |
| `PORT`          | `5000`                                    | API port                               |
| `MONGO_URI`     | `mongodb://127.0.0.1:27017/taskmanager`   | MongoDB connection string              |
| `CLIENT_ORIGIN` | `http://localhost:5173`                   | Allowed CORS origin for the frontend   |

### `frontend/.env` (optional)

| Variable        | Default                       | Description                                                |
| --------------- | ----------------------------- | ---------------------------------------------------------- |
| `VITE_API_URL`  | (uses Vite proxy → `/api`)    | Override only if not using the Vite dev proxy              |

## Notes

- **Dark mode** is class-based (Tailwind `darkMode: 'class'`) and stored in `localStorage.theme`. It also respects the OS-level `prefers-color-scheme` on first load.
- **Filters** (`?search=`, `?status=`) are evaluated server-side against the Mongo collection; the frontend debounces typing by 250 ms.
- **Validation** happens at three layers: the form (required + `maxLength`), the API (Mongoose validators on every write, `runValidators` on update), and ObjectId checks (so a bad URL returns `400` not `500`).
