# ProductHype

Simple full-stack starter for tracking products that are hyped today.

## Project structure

- `backend/` – Express API exposing:
  - `GET /api/health`
  - `GET /api/products/hyped-today`
- `frontend/` – React + Vite app rendering a ranked list on the **Product Hype** page.
- `backend/db/migrations/001_init.sql` – initial schema for `Product`, `SourcePost`, and `DailyRank`.

## Prerequisites

- Node.js 18+
- npm 9+

## Local setup

1. Copy env template and adjust values if needed:

   ```bash
   cp .env.example .env
   ```

2. Install dependencies:

   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. Start backend API (from repo root):

   ```bash
   cd backend
   npm run dev
   ```

   Backend runs on `http://localhost:3001`.

4. Start frontend (new terminal, from repo root):

   ```bash
   cd frontend
   npm run dev
   ```

   Frontend runs on `http://localhost:5173` and proxies `/api/*` requests to the backend.

## Database schema

The initial migration file (`backend/db/migrations/001_init.sql`) contains tables for:

- `products`
- `source_posts`
- `daily_ranks`

You can apply it with your preferred migration tool or via SQLite/Postgres CLI.
