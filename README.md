# Acadex Labs — Full-stack premium website

React + Vite frontend, Flask REST API, SQLite development database, JWT-protected admin dashboard.

## Requirements
- Node.js 20.19+ (or current supported LTS)
- Python 3.10+
- Git

## 1. Start backend (Windows PowerShell)
```powershell
cd backend
py -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```
Edit `backend/.env`: set unique long random `SECRET_KEY` and `JWT_SECRET_KEY`, and a strong `ADMIN_PASSWORD`. Never commit `.env`.
```powershell
python app.py
```
Backend health check: `http://localhost:5000/api/health`.

## 2. Start frontend (second terminal, project root)
```powershell
npm install
copy .env.example .env
npm run dev
```
Open `http://localhost:5173`.

## 3. Admin dashboard
Visit `http://localhost:5173/admin`. Sign in using `ADMIN_USERNAME` and `ADMIN_PASSWORD` from `backend/.env`.
Features: dashboard counts, enquiry list/status management/deletion, and portfolio project create/edit/delete.

## 4. Deployment
Frontend: deploy repository to Vercel. Build command `npm run build`, output `dist`. Set `VITE_API_BASE_URL` to the deployed backend URL ending `/api`.
Backend: deploy the `backend` directory to Render or another Python host with `pip install -r requirements.txt` and `gunicorn app:app`. Configure `SECRET_KEY`, `JWT_SECRET_KEY`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `FRONTEND_ORIGIN` (exact deployed frontend origin), and `DATABASE_URL`.

Use managed PostgreSQL in production and set `DATABASE_URL` in SQLAlchemy-compatible form, such as `postgresql+psycopg://USER:PASSWORD@HOST:5432/DBNAME`. SQLite on ephemeral hosting may lose data on redeploy/restart. SQLAlchemy supports PostgreSQL with the appropriate driver added to requirements. Keep secrets private, use HTTPS, restrict CORS, add rate limiting/CAPTCHA, backups and a secure password reset workflow before public launch.

JWT is stored in sessionStorage in this starter. For a higher-security production deployment, consider HttpOnly secure cookies and a stricter threat model review.

## Interactive 3D mascot system

The project includes two original, coordinated ACADEX LABS 3D mascots:
- Mira (girl mascot): `public/characters/acadex-girl.webp`
- Ari (boy mascot): `public/characters/acadex-boy.webp`
- Original combined artwork: `public/characters/acadex-mascots-original.png`

`src/components/characters/CharacterCompanion.jsx` adds a route-aware floating mascot companion. The mascots alternate by page (Home: Mira, Services: Ari, Work: Mira, About: Ari, Contact: Mira). Click the character to cycle through friendly messages and trigger a cheer animation. The companion is hidden on `/admin` and adapts to mobile screens. It uses the existing Framer Motion dependency; no additional package is required.

To adjust the mascot's page assignment or dialogue, edit `characterByPath` in `CharacterCompanion.jsx`. To adjust size and position, edit the `.mascot-dock`, `.mascot-button`, and mobile rules near the end of `src/styles.css`.
