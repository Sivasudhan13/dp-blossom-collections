# DP Blossom Collections

Full-stack MERN e-commerce & bridal atelier platform for **DP Blossom Collections** — handcrafted South Indian temple & jasmine hair jewelry.

Developed by **INMY**.

## Project Structure
- `client/` — Customer storefront (React 19, Vite, Tailwind CSS, Framer Motion, Lenis)
- `admin/` — Standalone Atelier Admin Dashboard (Products CRUD, Orders, Bridal Consultations)
- `server/` — Express API + Mongoose (MongoDB Atlas) + static serving for both `client/dist` and `admin/dist`

## Production Build & Run
```bash
npm run install:all
npm run build:all
npm start
```
- **Storefront**: `http://localhost:5000/`
- **Admin Dashboard**: `http://localhost:5000/admin/` (default passcode: `dpblossom2026`, configurable via `ADMIN_PASSCODE` in `server/.env`)

## Environment Variables (`server/.env`)
See `server/.env.example` for required keys (`PORT`, `MONGODB_URI`, `CLIENT_URL`, `ADMIN_PASSCODE`, `ADMIN_SECRET`).
