# Smart Shop — Hybrid E-Commerce SaaS & Marketplace

Full-stack **Node.js + Express + SQLite** commercial e-commerce SaaS & marketplace platform.

## Features
- **Hybrid Marketplace**: Multi-merchant catalog, district & category filtering, instant search, quick-view modal, and multi-vendor cart with promo coupon + live delivery calculation.
- **Dedicated Branded Storefronts (`/:slug` or `?shop=slug`)**: Standalone storefront per merchant with custom theme color, coupon codes, and hotline.
- **1-Page Conversion Funnels (`?funnel=productId`)**: Countdown timer, express checkout, and automatic incomplete lead capture after 1.5s.
- **Merchant SaaS Workspace**: Incomplete lead recovery (Call / WhatsApp / Convert), order management, 1-click Steadfast/Pathao/RedX booking, A4 Invoice & 4x6 Shipping Label printing, product CRUD, funnel customizer, KYC & billing.
- **Super Admin Console** (`PIN: 1234` by default): Platform GMV, merchant suspend/activate, NID/KYC approvals, billing approvals, JSON backup export/import, and reset.
- **Database Persistence**: Uses Node.js built-in SQLite (`node:sqlite` -> `data/smartshop.sqlite`) on Node 22+, with automatic atomic JSON fallback (`data/smartshop.json`) on Node 20.

## Quick Start (Local or VPS)
```bash
npm install
npm start
```
The app runs on `http://localhost:8080` (or `process.env.PORT`).

## Deploy to Render / Railway / Fly.io
1. Push this directory (`index.html`, `assets/`, `server.js`, `db.js`, `package.json`) to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) or [Railway](https://railway.app).
   - Build Command: `npm install`
   - Start Command: `npm start`
3. Your app will be live with a public HTTPS URL and clean storefront links like `https://your-app.onrender.com/saif-shop`.
