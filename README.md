# ⚡ TaskFlow

### Production-Ready Full-Stack Task Management System

TaskFlow is a **full-stack task management application** built with modern frontend and backend technologies, featuring secure JWT authentication, task lifecycle management, filtering, search, pagination and dashboard analytics.

The project follows a structured **frontend + backend architecture** with a dedicated REST API, PostgreSQL database and Prisma ORM.

---

# ✨ Features

### 🔐 Authentication & Security

* 👤 User registration and login
* 🔑 JWT-based authentication
* 🎟️ Access & refresh token architecture
* 🔄 Refresh token rotation
* 🔐 Password hashing using bcrypt
* 🚪 Secure logout flow

### 📋 Task Management

* ➕ Create tasks
* 📖 View tasks
* ✏️ Update tasks
* 🗑️ Delete tasks
* 🔄 Toggle task status
* 📌 Task priority management

### 📊 Task Workflow

Tasks move through a defined lifecycle:

```text id="v2r4pq"
┌───────────┐
│  Pending  │
└─────┬─────┘
      ↓
┌──────────────┐
│ In Progress  │
└──────┬───────┘
       ↓
┌─────────────┐
│  Completed  │
└─────────────┘
```

### 🔎 Search & Filtering

* Search tasks by title
* Filter by task status
* Filter by priority
* Pagination for task results

### 📈 Dashboard Analytics

* Task statistics
* Visual dashboard analytics
* Charts using Recharts
* Task status overview

### 🎨 UI & Experience

* 🌙 Dark mode
* ☀️ Light mode
* 📱 Fully responsive design
* ⚡ Modern Next.js App Router architecture

---

# 🛠️ Tech Stack

## 🖥️ Frontend

![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge\&logo=next.js\&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-433E38?style=for-the-badge\&logo=react\&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge\&logo=axios\&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=for-the-badge\&logo=chartdotjs\&logoColor=white)

## ⚙️ Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=node.js\&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express\&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)

## 🗄️ Database & ORM

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge\&logo=postgresql\&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge\&logo=prisma\&logoColor=white)

## 🔐 Security

![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge\&logo=jsonwebtokens\&logoColor=white)
![Bcrypt](https://img.shields.io/badge/bcrypt-003A70?style=for-the-badge\&logoColor=white)

---

# 🎨 Technology Overview

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,ts,tailwind,nodejs,express,postgres,prisma,git,github" />
</p>

---

# 🏗️ System Architecture

```text id="p1k2rm"
                         TaskFlow
                            │
             ┌──────────────┴──────────────┐
             │                             │
       Next.js Frontend              Express Backend
             │                             │
             ↓                             ↓
        Zustand Store                REST API Layer
             │                             │
             ↓                             ↓
          Axios ───────────────────→ Controllers
                                           │
                                           ↓
                                       Services
                                           │
                                           ↓
                                      Prisma ORM
                                           │
                                           ↓
                                    PostgreSQL DB
```

---

# 🔐 Authentication Architecture

TaskFlow uses **JWT-based authentication with separate access and refresh token concepts**.

```text id="3g5f8p"
User
 ↓
Register / Login
 ↓
Express API
 ↓
Password Verification
 ↓
JWT Authentication
 ↓
Access Token + Refresh Token
 ↓
Authenticated Requests
```

### 🔄 Token Refresh Flow

```text id="x7m3pk"
Access Token
     ↓
Request
     ↓
Token Expired?
   ↙       ↘
 No        Yes
 ↓          ↓
Success   Refresh Token
            ↓
      New Access Token
            ↓
      Retry Request
```

The application also implements **refresh token rotation** as part of the authentication architecture.

---

# 🔄 API Request Flow

```text id="c8m1zx"
Next.js UI
    ↓
Zustand State
    ↓
Axios
    ↓
Express REST API
    ↓
Controller
    ↓
Service Layer
    ↓
Prisma ORM
    ↓
PostgreSQL
    ↓
Response
    ↓
Zustand / UI Update
```

This separation keeps the frontend, API layer, business logic and persistence layer organized independently.

---

# 📋 Task Management Flow

```text id="m9q4vx"
                    Task
                     │
          ┌──────────┼──────────┐
          │          │          │
          ↓          ↓          ↓
       Create       Read      Update
          │          │          │
          └──────────┼──────────┘
                     │
                     ↓
                   Delete
```

Supported operations:

| Method   | Operation             |
| -------- | --------------------- |
| `POST`   | Create task           |
| `GET`    | Fetch tasks           |
| `GET`    | Fetch single task     |
| `PATCH`  | Update task           |
| `DELETE` | Delete task           |
| `PATCH`  | Toggle task status    |
| `GET`    | Fetch task statistics |

---

# 📊 Dashboard & Analytics

TaskFlow provides a dashboard for monitoring task activity and statistics.

```text id="b8n2kd"
Tasks
  │
  ├── Pending
  ├── In Progress
  └── Completed
          │
          ↓
    Task Statistics
          │
          ↓
       Dashboard
          │
          ↓
       Recharts
```

The dashboard uses **Recharts** to visualize task-related statistics.

---

# 🔎 Search, Filtering & Pagination

Task retrieval supports:

* 🔍 Search by title
* 📌 Filter by priority
* 🔄 Filter by status
* 📄 Paginated results

```text id="w4z7nc"
User Query
    ↓
Search / Filters
    ↓
Pagination Parameters
    ↓
REST API
    ↓
Database Query
    ↓
Paginated Results
    ↓
Frontend
```

---

# 🌙 Theme System

TaskFlow supports both:

* ☀️ Light Mode
* 🌙 Dark Mode

Theme state is handled using **next-themes**.

---

# 📂 Project Structure

```text id="k2v9fd"
task-manager/
│
├── backend/
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   └── prisma/
│
└── frontend/
    │
    ├── app/
    ├── components/
    ├── hooks/
    ├── lib/
    ├── store/
    └── types/
```

### Backend

Structured around:

* Controllers
* Middleware
* Routes
* Services
* Configuration
* Utility functions
* Prisma schema

### Frontend

Structured around:

* Next.js App Router
* Reusable components
* Custom hooks
* API utilities
* Zustand store
* Type definitions

---

# 🔌 API Endpoints

## 🔐 Authentication

| Method | Endpoint                     | Description          |
| ------ | ---------------------------- | -------------------- |
| `POST` | `/api/v1/auth/register`      | Register new user    |
| `POST` | `/api/v1/auth/login`         | Login                |
| `POST` | `/api/v1/auth/refresh-token` | Refresh access token |
| `POST` | `/api/v1/auth/logout`        | Logout               |
| `GET`  | `/api/v1/auth/me`            | Get current user     |

## 📋 Tasks

| Method   | Endpoint                   | Description         |
| -------- | -------------------------- | ------------------- |
| `GET`    | `/api/v1/tasks`            | Get paginated tasks |
| `POST`   | `/api/v1/tasks`            | Create task         |
| `GET`    | `/api/v1/tasks/:id`        | Get single task     |
| `PATCH`  | `/api/v1/tasks/:id`        | Update task         |
| `DELETE` | `/api/v1/tasks/:id`        | Delete task         |
| `PATCH`  | `/api/v1/tasks/:id/toggle` | Toggle task status  |
| `GET`    | `/api/v1/tasks/stats`      | Get task statistics |

---

# 🚀 Getting Started

## Prerequisites

Make sure you have:

* Node.js 18+
* PostgreSQL
* npm

---

## 1️⃣ Clone the Repository

```bash
git clone <your-repository-url>
cd task-manager
```

---

## 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development

DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/taskmanager"

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

ALLOWED_ORIGINS=http://localhost:3000
```

Run Prisma migrations:

```bash
npx prisma migrate dev --name init
```

Start the backend:

```bash
npm run dev
```

---

## 3️⃣ Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

---

# 🔐 Environment Variables

Never commit actual `.env` files or secrets to the repository.

Use environment variables for:

* Database credentials
* JWT secrets
* Token configuration
* Allowed origins
* Other environment-specific configuration

A `.env.example` file should be used as the reference for required variables.

---

# 📚 Key Concepts Demonstrated

* ⚡ Next.js 14 App Router
* 🟦 TypeScript full-stack development
* 🟢 Node.js & Express REST APIs
* 🐘 PostgreSQL database design
* 🔷 Prisma ORM
* 🔐 JWT authentication
* 🔄 Access & refresh token architecture
* ♻️ Refresh token rotation
* 🔒 bcrypt password hashing
* 🗂️ Service-layer backend architecture
* 🧠 Zustand state management
* 🔌 Axios interceptors
* 📊 Dashboard analytics
* 🔎 Search & filtering
* 📄 Pagination
* 🌙 Dark / Light mode
* 📱 Responsive UI

---

# 📸 Screenshots

Add your best screenshots here:

### 🏠 Dashboard

<!-- Add dashboard screenshot -->

### 📋 Task Management

<!-- Add task management screenshot -->

### 📊 Analytics

<!-- Add analytics screenshot -->

### 🌙 Dark Mode

<!-- Add dark mode screenshot -->

### 📱 Responsive UI

<!-- Add mobile screenshot -->

---

# 🔮 Future Improvements

Potential improvements include:

* 👥 Team-based task management
* 🔔 Task notifications
* 📅 Due dates and reminders
* 🏷️ Custom task labels
* 📎 File attachments
* 💬 Task comments
* 🔐 Role-based permissions
* 📊 Advanced analytics
* 🔄 Real-time task updates

---

# 👨‍💻 Author

### Ravi Prakash Mishra

**MERN Stack Developer | React.js | JavaScript | Generative AI**

Interested in building scalable full-stack applications and exploring the intersection of **modern web development and Generative AI**.

⭐ If you find this project useful, consider giving the repository a star.

---

# 📄 License

This project is licensed under the **MIT License**.
