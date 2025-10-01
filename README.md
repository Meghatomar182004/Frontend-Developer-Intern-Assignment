# Frontend Developer Intern — Assignment Submission

I built a small full-stack project as the Frontend Developer intern assignment.  
It contains a **Next.js** frontend (TailwindCSS) and a **Node.js + Express** backend (MongoDB via Mongoose) with JWT-based authentication.

This repo is structured for quick review and deployment.

## What I implemented (high level)
- Frontend:
  - Next.js pages for Signup, Login, Dashboard, and Profile.
  - TailwindCSS for responsive UI.
  - Forms with client-side validation using React Hook Form.
  - Protected routes (dashboard & profile require login).
  - CRUD UI for a sample entity: **Tasks** (create, read, update, delete).
  - Search and filter in the dashboard task list.

- Backend:
  - Node.js + Express server with JWT authentication.
  - Mongoose models for User and Task.
  - Routes: auth (signup/login), users (profile), tasks (CRUD + search).
  - Password hashing (bcrypt) and JWT middleware.
  - Basic server-side validation.

- Extras:
  - Postman collection (in `/docs`).
  - `.env.example` for both frontend and backend.
  - Instructions below to run locally and notes on scaling.

## Quick start (local)

### Requirements
- Node.js (16+)
- npm or yarn
- MongoDB (local or Atlas)

### Backend
```bash
cd backend
cp .env.example .env
# Edit .env to provide MONGO_URI and JWT_SECRET
npm install
npm run dev
# server runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.local.example .env.local
# Edit if you need to change API_BASE_URL
npm install
npm run dev
# frontend runs on http://localhost:3000
```

Open http://localhost:3000 in your browser.

### Default API endpoints
- `POST /api/auth/signup` — register
- `POST /api/auth/login` — login (returns JWT)
- `GET /api/users/me` — get profile (protected)
- `PUT /api/users/me` — update profile (protected)
- `GET /api/tasks` — list tasks (supports ?search= and ?status=)
- `POST /api/tasks` — create task
- `PUT /api/tasks/:id` — update task
- `DELETE /api/tasks/:id` — delete task

## How I would scale this for production
- Frontend: deploy to Vercel/Netlify, enable CDN, split large bundles, enable SSR caching where appropriate.
- Backend: containerize and deploy with autoscaling (Docker + Kubernetes / managed services). Use a managed DB (MongoDB Atlas), add Redis for caching, and put the backend behind an API gateway.
- Security: use httpOnly cookies for tokens or short-lived access + refresh tokens; enable rate limiting; centralize logging and monitoring.

## Contact / Submission
- Email this repo link to the addresses provided in the task.
- I can provide a live demo or Docker images upon request.

Best,  
Ramkrishna Tomar
