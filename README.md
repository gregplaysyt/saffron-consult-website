# Saffron Consult

Website for **Saffron Consult**, an independent travel consultancy based in
Lagos, Nigeria (working with travellers and small teams since 2011). The build
spec lives in [`SPEC.md`](SPEC.md), which is the single source of truth for the
copy, design tokens, and the API contract shared by the backend and frontend.

## What is here

| Path | What |
|------|------|
| `backend/` | Django + Django REST Framework API (all routes under `/api/`) |
| `frontend/` | Vite + React single-page frontend (JavaScript, no TypeScript) |
| `SPEC.md` | Design tokens, page copy, seed data, and API contract |

## Quick start

### 1. Backend (Django)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py loaddata seed
python manage.py runserver
```

The API is served at <http://localhost:8000>.

### 2. Frontend (Vite + React)

```bash
cd frontend
npm install
npm run dev
```

Open the printed local URL (default <http://localhost:5173>). The Vite dev
server proxies `/api` to `http://localhost:8000`, so the frontend only uses
relative URLs.

## API

- `GET /api/destinations/` — list of destinations
- `GET /api/news/` — list of news articles
- `GET /api/forum/threads/` — list of forum threads
- `GET /api/forum/stats/` — `{ members, threads, replies_today, consultants }`
- `GET /api/team/` — list of team members
- `POST /api/enquiries/` — create an enquiry, returns `{ id, status: "received" }` (201) or field errors (400)
- `GET /api/health/` — `{ status: "ok" }`

See `backend/README.md` for backend setup and admin details, and
`frontend/README.md` for the frontend structure, routes, and fallback behavior.
