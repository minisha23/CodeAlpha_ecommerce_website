# ShopHub — Full Stack E-Commerce

React + Vite frontend · Express + Prisma + PostgreSQL backend

## Local Development

```bash
# Backend
cd backend
cp .env.example .env   # configure DATABASE_URL, JWT_SECRET
npm install
npx prisma migrate dev
npm run db:seed
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

**Demo accounts** (after seed):
- Admin: `admin@shophub.com` / `admin123`
- User: `demo@shophub.com` / `demo123`

## Deploy

### 1. Backend + Database (Render)

1. Push this repo to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Blueprint**
3. Connect repo — Render reads `render.yaml` automatically
4. Set `CLIENT_URL` to your frontend URL (e.g. `https://your-app.vercel.app`)
5. After deploy, run seed once via Render Shell: `npm run db:seed`

### 2. Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) → **Add New Project** → import GitHub repo
2. Set **Root Directory** to `frontend`
3. Add environment variable:
   - `VITE_API_URL` = `https://your-api.onrender.com/api`
4. Deploy

### 3. Update CORS

Set `CLIENT_URL` on Render to match your Vercel frontend URL exactly.

## Project Structure

```
backend/     Express API, Prisma, JWT auth
frontend/    React SPA, Context API, Axios
render.yaml  Render deployment blueprint
```
