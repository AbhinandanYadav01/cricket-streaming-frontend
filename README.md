# CricWave Frontend

Public match listing + watch experience (React + Vite).

## Requirements

- Node.js 18+

## Setup

```bash
npm install
npm run dev
```

Vite runs on `http://localhost:5173`.

## Backend API

The frontend calls `/api/*`. In development, `vite.config.js` proxies `/api` to the backend.

Optional environment override:

```bash
copy .env.example .env
```

`VITE_API_BASE_URL` (example: `http://localhost:4000`) is useful when you deploy the frontend separately from the backend and need to point at an external API.

## Production build

```bash
npm run build
npm run preview
```

