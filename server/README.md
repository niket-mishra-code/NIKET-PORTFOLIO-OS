# Portfolio OS Server

Express.js + Node.js + Mongoose REST API backend for Niket Mishra's Windows OS portfolio.

## Setup

1. Copy `.env.example` to `.env` and fill in your values:
   - `MONGO_URI` — MongoDB Atlas or local connection string
   - `ADMIN_PASSWORD` — Password for `/api/auth/login`
   - `JWT_SECRET` — Long random string used to sign admin JWT tokens
   - `PORT` — API port (default `5000`)
   - `CLIENT_URL` — Allowed CORS origin (default `http://localhost:5173`)
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Seed your exact resume data into MongoDB:
   ```bash
   npm run seed
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/health` — Server and database status
- `POST /api/auth/login` — Body: `{ "password": "..." }` → returns `{ token, role, expiresIn }`
- `GET /api/auth/verify` — Protected token check (`Authorization: Bearer <token>`)
- `/api/profile` — `GET` (public), `POST`, `PUT`, `PUT /:id`, `DELETE`, `DELETE /:id` (JWT-protected)
- `/api/projects` — `GET`, `GET /:id` (public), `POST`, `PUT /:id`, `DELETE /:id` (JWT-protected)
- `/api/skills` — `GET` (optional `?category=technical|databases|soft`), `GET /:id` (public), `POST`, `PUT /:id`, `DELETE /:id` (JWT-protected)
- `/api/education` — `GET`, `GET /:id` (public), `POST`, `PUT /:id`, `DELETE /:id` (JWT-protected)
