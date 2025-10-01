I built this project as part of the Frontend Developer Intern assignment. It is a full-stack web app with authentication and a dashboard. The frontend is built using Next.js + TailwindCSS + Material UI and the backend is powered by Node.js + Express + MongoDB.

I also added Docker support so the whole stack (frontend, backend, MongoDB) can be run with a single command.

Features Implemented:

Frontend:

Next.js with TailwindCSS and Material UI for responsive UI.

Signup and Login forms with validation.

Protected routes (dashboard and profile require login).

Dashboard with CRUD operations on tasks.

Task status management (todo, in-progress, done).

Search and filter on tasks.

Profile page with fetch + update.

Dark/Light mode toggle for a modern touch.

Backend:

Node.js + Express server.

JWT-based authentication with middleware.

Password hashing with bcrypt.

Routes:

/api/auth/signup and /api/auth/login

/api/users/me (GET, PUT)

/api/tasks (CRUD + search/filter)

MongoDB for data persistence (via Mongoose).

How to Run:

Run locally:

Clone the repo

Start MongoDB locally (or use MongoDB Atlas)

Setup backend:

cd backend
cp .env.example .env   # update MONGO_URI and JWT_SECRET
npm install
npm run dev

Backend runs at: http://localhost:5000

Setup frontend:

cd frontend
cp .env.local.example .env.local   # update NEXT_PUBLIC_API_BASE_URL if needed
npm install
npm run dev

Frontend runs at: http://localhost:3000
