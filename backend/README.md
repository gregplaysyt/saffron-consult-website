# Saffron Consult — Django REST API backend

Django + Django REST Framework backend for the Saffron Consult travel consultancy.
All routes live under `/api/`.

## Requirements

- Python 3.12
- Django 5.x
- Django REST Framework
- django-cors-headers

## Setup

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

The API is served at http://localhost:8000.

## Endpoints

- `GET /api/destinations/` -> list of destinations
- `GET /api/news/` -> list of news articles
- `GET /api/forum/threads/` -> list of forum threads
- `GET /api/forum/stats/` -> `{ members, threads, replies_today, consultants }`
- `GET /api/team/` -> list of team members
- `POST /api/enquiries/` -> create an enquiry, returns `{ id, status: "received" }` (201) or field errors (400)
- `GET /api/health/` -> `{ status: "ok" }`

## Admin

Run `python manage.py createsuperuser` to create an admin login, then visit
http://localhost:8000/admin/ to manage destinations, news, forum threads, team
members, and enquiries.


## Deploying on Railway

Railway runs this backend from its own servers so it stays on 24/7 (unlike
GitHub Pages, which is static files only). Setup is one-time:

1. In Railway, create a **New Project** and add a service from this GitHub repo.
2. Set the service's **Root Directory** to `backend`.
3. Add a **PostgreSQL** database (Railway injects `DATABASE_URL` automatically).
4. In **Variables**, add a `SECRET_KEY` (any long random string) and, if you
   want, `DJANGO_DEBUG=False`.
5. Deploy. The `railway.json` in this folder handles the build (collecting
   static files), migrations, and the start command (gunicorn).

The API will then be at `https://<your-app>.up.railway.app/api/`, and the admin
at `https://<your-app>.up.railway.app/admin/`.

Note: the first deploy creates the database tables but does not load sample
content. To seed the demo data once, add a one-off deploy command
`python manage.py loaddata seed`, or use the admin to add content manually.
