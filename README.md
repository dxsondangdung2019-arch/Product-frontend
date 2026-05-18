# Product Showcase Application

A production-style frontend assessment project built with React, Vite, TypeScript, TailwindCSS, React Router, Axios, React Query, Docker, and Mockoon.

## Features

- Login and logout flow
- Protected routes
- Product list and product detail pages
- Responsive desktop/mobile UI
- Search by product name
- Advanced filtering across product fields
- Loading and error states
- Reusable component architecture
- 120 generated products
- Mockoon-ready API export

## Folder Structure

```text
.
├─ Dockerfile
├─ docker-compose.yml
├─ mockoon-data.json
├─ package.json
├─ README.md
├─ DECISION_LOG.md
├─ scripts/
└─ src/
```

## Installation

```bash
npm install
```

## Development

Start the app:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Mockoon

1. Open Mockoon Desktop.
2. Import `mockoon-data.json`.
3. Start the environment on port `3001`.
4. Set `VITE_API_URL=http://localhost:3001` in your environment if needed.

### Demo login

- Email: `demo@showcase.app`
- Password: `password123`

## Docker

Run the app and the mock API together:

```bash
docker compose up --build
```

- Frontend: http://localhost:4173
- Mock API: http://localhost:3001

If you prefer local development without Docker, start Mockoon Desktop with the imported environment first, then run `npm run dev`.

## Architecture Notes

- The app uses React Query for remote state and cached reads.
- Axios centralizes API access and auth headers.
- Route protection is handled in a dedicated wrapper component.
- Product filtering stays client-side for fast interactions and a simpler mock API.
- Mockoon serves the login and catalog endpoints used by the app.

## Best Practices

- Keep feature logic close to the route that owns it.
- Extract reusable UI into small, focused components.
- Keep network code separate from presentation.
- Use local storage only for the minimal auth session.
- Prefer deterministic mock data for reproducible assessment reviews.
