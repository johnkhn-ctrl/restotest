# Cloudflare Pages Deployment Guide

## 1. Upload this project to GitHub

Create a new GitHub repository and upload the full project folder, including:

```text
public/
functions/
package.json
wrangler.toml
schema.sql
```

Do not upload only the `public` folder. The backend API is inside `functions/`.

## 2. Connect GitHub to Cloudflare Pages

In Cloudflare:

1. Go to **Workers & Pages**.
2. Choose **Create application**.
3. Choose **Pages**.
4. Connect your GitHub repository.
5. Use these settings:

```text
Framework preset: None
Build command: npm run build
Build output directory: public
Root directory: / or blank
Node version: 20 or newer
```

Deploy.

## 3. Test after deployment

Open these URLs after the deployment finishes:

```text
https://YOUR-SITE.pages.dev/api/health
https://YOUR-SITE.pages.dev/api/menu
https://YOUR-SITE.pages.dev/api/orders
```

Expected:

- `/api/health` returns `{ "ok": true }`
- `/api/menu` returns your menu JSON
- `/api/orders` returns an orders object; if D1 is not connected yet, it will say `databaseConnected: false`

## 4. Optional: enable permanent order storage with D1

The app works without D1, but order history will not be permanently saved until you connect D1.

Install dependencies locally:

```bash
npm install
```

Log in to Cloudflare:

```bash
npx wrangler login
```

Create a D1 database:

```bash
npx wrangler d1 create restaurant_orders
```

Copy the `database_id` Cloudflare prints.

Edit `wrangler.toml` and replace the commented D1 block with:

```toml
[[d1_databases]]
binding = "DB"
database_name = "restaurant_orders"
database_id = "YOUR_DATABASE_ID_HERE"
```

Create the database table:

```bash
npx wrangler d1 execute restaurant_orders --remote --file=./schema.sql
```

Commit and push the updated `wrangler.toml` to GitHub. Cloudflare will redeploy automatically.

## 5. Common mistakes

### Mistake: only the homepage works, but menu does not load

Check:

```text
/api/menu
```

If this is 404, the `functions/` folder was not deployed. Make sure you connected the full GitHub repository and not only the `public` folder.

### Mistake: orders submit but history is empty

This means D1 is not connected yet. The app still works for the customer and waiter screen, but permanent order history requires the optional D1 setup above.

### Mistake: Cloudflare build fails

Use:

```text
Build command: npm run build
Build output directory: public
```

Also make sure `package.json`, `public/`, and `functions/` are all at the repository root.
