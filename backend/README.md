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
