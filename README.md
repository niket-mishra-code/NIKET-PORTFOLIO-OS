# Niket Portfolio OS

A Windows 11-inspired interactive developer portfolio built with the **MERN stack** (`React`, `Vite`, `Tailwind CSS`, `Node.js`, `Express`, `MongoDB`) and a **JWT-protected No-Code Admin Panel** for live content updates.

---

## Features

- **Windows OS Desktop Shell** — Full-screen gradient desktop with **3 wallpaper themes** (*Azure Bloom*, *Aurora Dusk*, *Obsidian Frost*), clickable desktop icons, a right-click desktop context menu, a bottom taskbar with active app indicators, a live digital clock with a calendar flyout, and a searchable **Start Menu**.
- **Reusable Window System (`Window.jsx`)** — Draggable (including drag-to-restore from maximized), 8-way resizable, minimizable (preserves mounted state), maximizable (button or double-click title bar), closable, and focus-layered. Automatically opens **full-screen** on mobile screens (`< 768px`).
- **Dark / Light Mode** — Smooth theme toggles in both the Taskbar system tray and Start Menu, synced across wallpaper, windows, Start Menu, and taskbar, persisted in `localStorage` with a flash-free boot script.
- **Cursor Parallax & Border Glow** — Smooth `requestAnimationFrame`-interpolated parallax depth on background wallpaper layers plus Fluent Reveal-inspired specular border highlights on open windows, with `prefers-reduced-motion` support and zero React re-renders per frame.
- **Dynamic Portfolio Windows** — **About Me**, **Projects**, **Skills** (with category filtering), **Education** timeline, **Contact** (with one-click copy buttons), and **Resume** (printable summary sheet + dynamic `Download Resume` link).
- **No-Code Admin Panel** — Password + JWT login (`POST /api/auth/login`), tabbed forms for **Profile & Resume**, **Projects**, **Skills**, and **Education** with full Add/Edit/Delete support, a dedicated `resumeUrl` field, and instant live sync across all open windows without page refreshes.
- **Loading Skeletons & Cold-Start Handling** — Tailored shimmer skeletons, a waking-up status banner for slow free-tier cold starts, and clean error states with a **Retry** button.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** (`client/`) | React 18, Vite 6, Tailwind CSS 3, Axios, Lucide React |
| **Backend** (`server/`) | Node.js, Express 4, Mongoose 8, JSON Web Tokens (JWT), CORS, dotenv |
| **Database** | MongoDB / MongoDB Atlas |

---

## Project Structure

```text
NIKET-PORTFOLIO-OS/
├── client/
│   ├── index.html
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── src/
│       ├── api/api.js                      # Axios client & Bearer JWT interceptor
│       ├── context/PortfolioContext.jsx    # Shared live state & instant Admin sync
│       ├── data/apps.js                    # Desktop icons & wallpaper presets
│       ├── hooks/                          # useClock, useIsMobile, useTheme, useMouseParallax
│       └── components/
│           ├── Desktop.jsx, DesktopIcon.jsx, AppIcon.jsx
│           ├── Taskbar.jsx, StartMenu.jsx, CalendarFlyout.jsx, ThemeToggle.jsx
│           ├── Window.jsx, WindowContent.jsx, WindowPreview.jsx
│           └── windows/
│               ├── AboutWindow.jsx, ProjectsWindow.jsx, SkillsWindow.jsx
│               ├── EducationWindow.jsx, ResumeWindow.jsx, ContactWindow.jsx
│               ├── AdminPanel.jsx, DataState.jsx
│               └── admin/                  # ProfileTab, ProjectsTab, SkillsTab, EducationTab
└── server/
    ├── server.js                           # Express entry point & CORS config
    ├── seed.js                             # One-command resume data seed script
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── models/                             # Profile, Project, Skill, Education
    ├── controllers/                        # REST & auth controllers
    ├── routes/                             # auth, profile, projects, skills, education
    └── middleware/                         # authMiddleware (JWT), errorMiddleware
```

---

## API Endpoints

All write endpoints (`POST`, `PUT`, `DELETE`) require `Authorization: Bearer <token>`.

| Endpoint | Methods | Access | Description |
| --- | --- | --- | --- |
| `/` | `GET` | Public | Server status and endpoint index |
| `/api/health` | `GET` | Public | Health check and MongoDB connection state |
| `/api/auth/login` | `POST` | Public | Body: `{ "password": "..." }` → returns JWT |
| `/api/auth/verify` | `GET` | Protected | Validates the current admin Bearer token |
| `/api/profile` | `GET` / `POST`, `PUT`, `PUT /:id`, `DELETE`, `DELETE /:id` | Public read / Protected write | Profile details, contact links, summary, and `resumeUrl` |
| `/api/projects` | `GET`, `GET /:id` / `POST`, `PUT /:id`, `DELETE /:id` | Public read / Protected write | Portfolio projects |
| `/api/skills` | `GET` (optional `?category=technical\|databases\|soft`), `GET /:id` / `POST`, `PUT /:id`, `DELETE /:id` | Public read / Protected write | Categorized skills |
| `/api/education` | `GET`, `GET /:id` / `POST`, `PUT /:id`, `DELETE /:id` | Public read / Protected write | Education timeline entries |

---

## Local Setup

### 1. Backend (`/server`)

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Generate a random `JWT_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Edit `server/.env`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/win_portfolio?retryWrites=true&w=majority
ADMIN_PASSWORD=your_secure_admin_password
JWT_SECRET=your_generated_96_char_hex_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

Seed your resume data into MongoDB and start the server:

```powershell
node seed.js
# or: npm run seed

npm run dev
```

Verify at `http://localhost:5000/api/projects`.

### 2. Frontend (`/client`)

In a second terminal:

```powershell
cd client
npm install
# Optional: Copy-Item .env.example .env (defaults to http://localhost:5000/api)
npm run dev
```

Open `http://localhost:5173`. Double-click desktop icons on desktop (or single-tap on mobile). Click **Admin Panel** and sign in with `ADMIN_PASSWORD` to edit portfolio content live.

---

## Deployment

### 1. MongoDB Atlas
- Under **Security → Network Access**, allow `0.0.0.0/0` so your cloud backend host can connect.

### 2. Backend (Render or Railway)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` — MongoDB Atlas connection string (include `/win_portfolio`)
  - `ADMIN_PASSWORD` — Admin Panel password
  - `JWT_SECRET` — Long random string
  - `CLIENT_URL` — Your deployed frontend URL (comma-separated URLs supported; `http://localhost:5173` stays allowed for local dev)

### 3. Frontend (Vercel or Netlify)
- **Root Directory:** `client`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:**
  - `VITE_API_URL` = `https://your-backend.onrender.com/api` *(no trailing slash)*

After deploying the frontend, update `CLIENT_URL` in your backend host to match the live frontend URL and restart the backend.

### 4. Update Your Resume Download Link
Open your live portfolio → **Admin Panel** → sign in → **Profile & Resume** → paste your hosted Resume PDF link into **Resume Download URL** → click **Save Profile & Resume**.

---

## Git Safety Checklist

Never commit `.env`, `node_modules`, or `dist`. Both `client/.gitignore` and `server/.gitignore` already ignore them (keeping `.env.example`). Run `git status` before every push to confirm no `.env` file is staged.

---

## Author

**Niket Mishra** — Full Stack Developer

- **GitHub:** [github.com/niket-mishra-code](https://github.com/niket-mishra-code)
- **LinkedIn:** [linkedin.com/in/niket-mishra108](https://linkedin.com/in/niket-mishra108/)
- **Email:** [niketkumarmishra108@gmail.com](mailto:niketkumarmishra108@gmail.com)
# MY-Portfolio-OS
#   N I K E T - P O R T F O L I O - O S  
 