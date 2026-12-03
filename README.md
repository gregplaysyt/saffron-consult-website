# Saffron Consult

Website for **Saffron Consult**, an independent travel consultancy based in
Lagos, Nigeria (working with travellers and small teams since 2011). The build
spec lives in [`SPEC.md`](SPEC.md), which holds the copy, design tokens, and API
contract shared by the backend and frontends.

The project has three parts: a public marketing site, a signed-in client app
("Sanctuary") for booking retreats and managing trips, and a Django API that
serves both.

## What is here

| Path | What |
|------|------|
| `frontend/` | Public marketing site (Vite + React, JavaScript). Destinations, news, forum, about and contact. |
| `webapp/` | "Sanctuary" client app (Vite + React, JavaScript). Account, retreat booking, cart and checkout, my trips, wellness plan and consultant chat. |
| `backend/` | Django + Django REST Framework API. All routes live under `/api/`. |
| `SPEC.md` | Design tokens, page copy, seed data, and API contract. |

The two frontends are separate Vite apps. `frontend/` serves the open pages;
`webapp/` serves the signed-in booking experience and is hosted under the
`/sanctuary/` path on GitHub Pages.

## Quick start

### 1. Backend (Django)

From the `backend/` directory:

```bash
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

The API is served at <http://localhost:8000>. See `backend/README.md` for the
full endpoint list, admin setup, and Railway deployment notes.

### 2. Marketing site

From the `frontend/` directory:

```bash
npm install
npm run dev
```

Open the printed local URL (default <http://localhost:5173>). The dev server
proxies `/api` to <http://localhost:8000>. See `frontend/README.md` for routes,
structure, and fallback behavior.

### 3. Sanctuary client app

From the `webapp/` directory:

```bash
npm install
npm run dev
```

Open the printed local URL (default <http://localhost:5173>). The dev server
also proxies `/api` to the local backend.

## API

All routes are under `/api/`. The public marketing endpoints:

- `GET /api/destinations/` — list of destinations
- `GET /api/news/` — list of news articles
- `GET /api/forum/threads/` — list of forum threads
- `GET /api/forum/stats/` — `{ members, threads, replies_today, consultants }`
- `GET /api/team/` — list of team members
- `POST /api/enquiries/` — create an enquiry
- `GET /api/health/` — `{ status: "ok" }`

The Sanctuary app also uses:

- `POST /api/auth/register/`, `POST /api/auth/login/`, `GET /api/auth/me/`
- `GET /api/retreats/`, `GET /api/retreats/<slug>/`
- `GET /api/flights/`
- `POST /api/bookings/`, `GET /api/bookings/mine/`, `GET /api/bookings/<reference>/`
- `POST /api/bookings/<reference>/pay/`
- `POST /api/bookings/<reference>/consultation/`
- `GET /api/bookings/<reference>/messages/`

## Hosting

- **GitHub Pages** hosts the static frontends. The marketing site sits at the
  root and the Sanctuary app sits at `/sanctuary/`. GitHub Pages is static-only,
  so real accounts and bookings need the backend.
- **Railway** hosts the Django API so it stays online around the clock. The
  Sanctuary app calls the live API in production builds and falls back to
  local, baked-in data when the API is unreachable, so the public pages still
  work without it.

See `backend/README.md` for the one-time Railway setup steps.
