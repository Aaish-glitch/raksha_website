Raksha Fashion — Handover Notes

Purpose
- Short, actionable guide to run, maintain, and extend the project locally.
- Assumptions: recipient can run Node.js, Docker, and optionally Python.

Quick summary
- Frontend: React + Vite — runs on `http://localhost:3001`
- Backend: Node.js + Express (TypeScript) — API on `http://localhost:5000`
- Python microservices: `python-services/analytics` and `python-services/inventory` (FastAPI)
- Redis: used for caching and demo user storage. Prefer running in Docker with a persistent volume.

Prerequisites
- Node.js 18+
- npm or yarn
- Docker (recommended for Redis and optional deployment)
- Python 3.10+ (only if using python-services locally)

Environment
- Copy `.env.example` to `.env` and edit values as needed.
- Important env vars: `BACKEND_PORT`, `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`, `FRONTEND_PORT`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.

Start the app locally (recommended flow)
1. Install dependencies

```bash
# from repo root
npm install
cd backend && npm install
cd ../frontend && npm install
```

2. Start Redis (with persistence)

```bash
# create a persistent redis container (persists to docker volume 'redis-data')
docker run --name raksha-redis -p 6379:6379 -v redis-data:/data -d redis:7 redis-server --appendonly yes
```

3. Start backend

```bash
cd backend
npm run dev
```

4. Start frontend (in a new terminal)

```bash
cd frontend
npm run dev
```

5. (Optional) Start Python services

```bash
cd python-services/analytics
python app.py

cd ../inventory
python app.py
```

Access URLs
- Storefront: `http://localhost:3001`
- Backend API: `http://localhost:5000`
- Login: `http://localhost:3001/login`
- Register: `http://localhost:3001/register`
- Admin: `http://localhost:3001/admin`

Redis notes
- If Redis is stopped and restarted without a volume, data is lost.
- We recommend using the Docker command above to enable persistence.
- To inspect Redis (CLI inside container):

```bash
docker exec -it raksha-redis redis-cli
keys *
get user:email:someone@example.com
exit
```

Data model notes
- For local/demo mode the backend persists users, products and orders to Redis (if available) and uses an in-memory fallback only when Redis is unreachable.
- Production deployment can continue to use Redis for a lightweight datastore, but for full relational features and long-term persistence we recommend PostgreSQL. Migration scaffolds exist under `backend/migrations` — run `npm run migrate` if moving to Postgres.

Files & important locations
- Backend entry: `backend/src/index.ts`
- Backend config: `backend/src/config` (redis, index.ts)
- User service: `backend/src/services/user.service.ts`
- Frontend entry: `frontend/src/main.tsx`, routes in `frontend/src/App.tsx`
- Admin UI: `frontend/src/pages/AdminDashboard.tsx`
- Python services: `python-services/analytics/app.py`, `python-services/inventory/app.py`

Testing and build
- Backend build: `cd backend && npm run build`
- Frontend build: `cd frontend && npm run build`
- Start both together: from repo root `npm run dev` (uses `concurrently` to run both dev servers)
- Start everything with one command: `npm run start:all`
- Smoke test the full flow: `npm run smoke:test`

Maintenance checklist for recipient
- Set production `JWT_SECRET` and other credentials in a secure secret store
- Replace in-memory demo user store with PostgreSQL-backed persistence for production
- Configure proper CORS and HTTPS for production
- Configure logging retention and rotate logs (logging settings in `.env`)

What I removed / cleaned
- Clarified and trimmed `.env.example` to explicit, required values and comments
- Added this `HANDOVER.md` with precise startup steps and verification commands

Next recommended actions
- If the recipient wants persistence across restarts, confirm volume backup policy for `redis-data` or use managed Redis in production
- Add a one-command start script (PowerShell/batch or Makefile) if preferred

If you want, I can:
- Add the one-command start script
- Replace the in-memory user store with a real Postgres implementation and migrate data into Postgres
- Create a basic admin onboarding flow

Contact
- Maintainer: Raksha Fashion (see repo owner)
