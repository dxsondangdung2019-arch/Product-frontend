# Trưng bày sản phẩm — Frontend

> Lightweight React + Vite storefront demo (TypeScript, Tailwind).

## Prerequisites

- Node.js 18+ or compatible
- npm or yarn
- (Optional) Docker & Docker Compose to run the Mock API via containers

## Install

```bash
npm install
```

## Environment

- Copy `.env` files as needed. The app reads `VITE_API_URL` to target an API.
- For local dev with built-in fallbacks the app works without a live API.

## Development

Start Vite dev server:

```bash
npm run dev
```

If you run a mock API (Mockoon or similar) expose it at `http://localhost:3001` and the dev server proxy maps `/api` → `http://localhost:3001` by default.

## Run with Docker Compose (optional)

This repository contains a `docker-compose.yml` that can start the app and a mock API together.

```bash
docker-compose up --build
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Useful scripts

- `scripts/serve-app-with-proxy.mjs` — helper used for preview/proxying in some setups
- `scripts/generate-mockoon-data.mjs` — regenerate embedded mock data

## Notes

- Dev fallbacks: when running in `import.meta.env.DEV` without `VITE_API_URL`, the app falls back to the local product catalog and a demo session so you can develop without Mockoon.
- Cart is a client-side feature persisted in `localStorage` under `app_cart_v1`.

---

If you'd like, I can add a quick `Makefile` or `package.json` scripts to simplify common flows (dev, mock, docker). # Product Showcase Application
