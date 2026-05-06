# Responsive Restaurant Menu App — Cloudflare Ready

This is a complete responsive restaurant digital menu app with:

- Mobile-first frontend
- Sticky category navigation
- Mobile bottom cart bar
- Tablet/desktop cart panel
- Item customization bottom sheet/modal
- English and Arabic RTL support
- Waiter-readable order summary screen
- Cloudflare Pages Functions backend routes under `/api/*`
- Optional Cloudflare D1 order storage
- Static fallback menu file so the menu still loads even if API deployment is misconfigured

## Best deployment target

Use **Cloudflare Pages connected to GitHub**.

Do not use simple dashboard drag-and-drop for the full backend version, because the backend depends on the root-level `functions/` folder.

## Cloudflare Pages settings

When creating the Cloudflare Pages project from GitHub, use:

```text
Framework preset: None
Build command: npm run build
Build output directory: public
Root directory: / or blank
Node version: 20 or newer
```

Cloudflare will deploy:

```text
public/       -> frontend/static assets
functions/    -> backend API routes
```

## API routes

```text
GET  /api/health
GET  /api/menu
GET  /api/categories
GET  /api/menu/:id
POST /api/orders
GET  /api/orders
```

## Important D1 note

The app works immediately without D1:

- `/api/menu` works
- frontend menu loads
- cart works
- Show to Waiter works
- `POST /api/orders` returns an order ID

Without D1, order history is not permanently stored. To permanently store orders, connect a Cloudflare D1 database using the steps in `CLOUDFLARE_DEPLOYMENT.md`.

## Local Node testing

The old Node local server is still included for quick local testing:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## Local Cloudflare-style testing

After installing dependencies:

```bash
npm install
npm run dev
```

Then open the local Wrangler URL shown in the terminal.

## Main files

```text
public/index.html                  Frontend HTML
public/styles.css                  Responsive CSS
public/app.js                      Frontend app logic
public/data/menu.json              Static menu fallback
functions/api/health.js            API health check
functions/api/menu.js              Cloudflare menu API
functions/api/categories.js        Cloudflare categories API
functions/api/menu/[id].js         Single item API
functions/api/orders.js            Cloudflare order API with optional D1 storage
functions/_shared/menu-data.js     Menu data used by API Functions
schema.sql                         Optional D1 schema
wrangler.toml                      Cloudflare Pages config
```

## Editing menu items

Edit:

```text
public/data/menu.json
```

Then sync the API copy:

```bash
node scripts/sync-menu-data.mjs
```

The API reads from:

```text
functions/_shared/menu-data.js
```
