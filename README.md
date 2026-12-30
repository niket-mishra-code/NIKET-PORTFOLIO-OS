# Niket Portfolio OS

An interactive Windows-inspired developer portfolio built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB.

The interface includes a desktop, draggable and resizable windows, taskbar, Start Menu, themes, portfolio applications, and a JWT-protected admin panel for managing live content.

## Features

- Windows-style desktop with taskbar, Start Menu, clock, and calendar
- Draggable, resizable, minimizable, maximizable, and closable application windows
- Responsive full-screen windows on mobile
- Light and dark themes
- About, projects, skills, education, resume, and contact windows
- MongoDB-backed portfolio content
- Admin login and live portfolio editing
- REST API for profile, projects, skills, education, and authentication

## Tech Stack

| Area | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, Axios, Lucide React |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens |

## Project Structure

```text
client/
  src/
    api/
    components/
    context/
    data/
    hooks/
server/
  controllers/
  middleware/
  models/
  routes/
```

## Local Development

### 1. Start MongoDB

Use a local MongoDB instance or a MongoDB Atlas cluster.

### 2. Configure the server

Create `server/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/portfolio_os
ADMIN_PASSWORD=change_this_password
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

Install dependencies and start the API:

```powershell
cd server
npm install
npm run seed
npm run dev
```

The API will be available at `http://localhost:5000`.

### 3. Start the frontend

Open another terminal:

```powershell
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

To use a different backend URL, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Available Commands

### Frontend

```powershell
cd client
npm run dev
npm run build
npm run preview
```

### Backend

```powershell
cd server
npm start
npm run dev
npm run seed
```

## API Routes

| Route | Methods | Access |
| --- | --- | --- |
| `/api/health` | GET | Public |
| `/api/auth/login` | POST | Public |
| `/api/auth/verify` | GET | Protected |
| `/api/profile` | GET, POST, PUT, DELETE | Public read; protected write |
| `/api/projects` | GET, POST, PUT, DELETE | Public read; protected write |
| `/api/skills` | GET, POST, PUT, DELETE | Public read; protected write |
| `/api/education` | GET, POST, PUT, DELETE | Public read; protected write |

Protected routes require:

```text
Authorization: Bearer <jwt-token>
```

## Deployment

### Backend

Deploy `server/` to Render, Railway, or another Node.js host with:

- Build command: `npm install`
- Start command: `npm start`
- `MONGO_URI`
- `ADMIN_PASSWORD`
- `JWT_SECRET`
- `CLIENT_URL`

Set `CLIENT_URL` to the deployed frontend origin.

### Frontend

Deploy `client/` to Vercel or Netlify with:

- Build command: `npm run build`
- Output directory: `dist`
- `VITE_API_URL=https://your-api-host/api`
