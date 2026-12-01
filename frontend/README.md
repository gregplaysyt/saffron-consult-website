# Saffron Consult - frontend

Static single-page frontend for the Saffron Consult travel consultancy. Built
with Vite + React (JavaScript, no TypeScript), react-router-dom and plain CSS
with design tokens.

## Stack

- Vite + React 18, JavaScript (.jsx)
- react-router-dom (BrowserRouter)
- Plain CSS with CSS variables (no framework, no Tailwind)
- Poppins (500/600/700) for headings and buttons, Lato (400/700) for body,
  loaded from Google Fonts in `index.html`

## Requirements

- Node.js 18+
- The Django backend from this repo should be running on
  `http://localhost:8000` (its `/api/` routes). The Vite dev server proxies
  `/api` to it, so the frontend only ever uses relative URLs.

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## API

`src/api.js` defines the fetch helpers:

- `getDestinations()` -> GET `/api/destinations/`
- `getNews()` -> GET `/api/news/`
- `getForumThreads()` -> GET `/api/forum/threads/`
- `getForumStats()` -> GET `/api/forum/stats/`
- `getTeam()` -> GET `/api/team/`
- `submitEnquiry(payload)` -> POST `/api/enquiries/`

Every read helper falls back to a small local dataset (the seed values from
`SPEC.md`) so the pages still render when the backend is offline. The enquiry
submit has no fallback: it surfaces success or error feedback to the user.

The base URL can be overridden with `VITE_API_BASE` (see `.env.example`).

## Structure

```
src/
  main.jsx               entry point, BrowserRouter
  App.jsx                routes + scroll management
  api.js                 fetch helpers + fallback data
  styles/global.css      tokens, base, components, pages
  components/            Navbar, Footer, CtaBand, SectionHeading, cards, ...
  pages/                 Home, Destinations, News, Forum, About, Contact
```

## Routes

- `/` Home
- `/destinations` Destinations
- `/travel-news` News
- `/forum` Forum
- `/about` About
- `/contact` Contact
