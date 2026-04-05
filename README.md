# TaskFlow — Task Management System

A production-ready full-stack Task Management System built with modern technologies.

## Tech Stack

### Backend
- **Node.js** + **Express** + **TypeScript**
- **PostgreSQL** database
- **Prisma** ORM
- **JWT** Authentication (Access + Refresh tokens)
- **bcrypt** password hashing

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Zustand** state management
- **Axios** with interceptors
- **Recharts** for dashboard analytics
- **next-themes** dark/light mode

## Features

- ✅ User registration and login
- ✅ JWT authentication with refresh token rotation
- ✅ Create, read, update, delete tasks
- ✅ Toggle task status (Pending → In Progress → Completed)
- ✅ Filter tasks by status and priority
- ✅ Search tasks by title
- ✅ Pagination
- ✅ Dashboard with charts and stats
- ✅ Dark / Light mode
- ✅ Fully responsive design

## Project Structure
task-manager/
├── backend/          # Node.js + Express API
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   └── prisma/
└── frontend/         # Next.js App
├── app/
├── components/
├── hooks/
├── lib/
├── store/
└── types/

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- npm

### Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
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
```bash
npx prisma migrate dev --name init
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login |
| POST | `/api/v1/auth/refresh-token` | Refresh access token |
| POST | `/api/v1/auth/logout` | Logout |
| GET | `/api/v1/auth/me` | Get current user |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/tasks` | Get all tasks (paginated) |
| POST | `/api/v1/tasks` | Create task |
| GET | `/api/v1/tasks/:id` | Get single task |
| PATCH | `/api/v1/tasks/:id` | Update task |
| DELETE | `/api/v1/tasks/:id` | Delete task |
| PATCH | `/api/v1/tasks/:id/toggle` | Toggle task status |
| GET | `/api/v1/tasks/stats` | Get task statistics |

## Environment Variables

Never commit `.env` files. Always use `.env.example` as reference.

## License
MIT