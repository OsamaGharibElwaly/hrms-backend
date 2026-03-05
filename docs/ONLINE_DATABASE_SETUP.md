# Online PostgreSQL Setup (Neon, Supabase, etc.)

Use a free hosted PostgreSQL so you don't need to install or run PostgreSQL locally.

## Option 1: Neon (recommended)

1. Go to **[neon.tech](https://neon.tech)** and sign up (free).
2. Create a new project (e.g. "HRMS").
3. Copy the **connection string** from the dashboard (Connection string → **URI**).
   - It looks like:  
     `postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require`
4. In your project root, create `.env` (or edit it) and add:
   ```env
   DATABASE_URL=postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
   JWT_SECRET=your_secret_key_here
   PORT=3000
   ```
5. Run `npm start`. The app will connect to Neon and create tables automatically.

## Option 2: Supabase

1. Go to **[supabase.com](https://supabase.com)** and create a project.
2. In **Project Settings → Database**, copy the **Connection string** (URI format).
3. Put it in `.env` as `DATABASE_URL=...`.
4. Start the app with `npm start`.

## Option 3: Railway, Render, or other providers

Use the PostgreSQL connection URL they give you and set it as `DATABASE_URL` in `.env`.  
If the URL already includes `?sslmode=require`, you can keep it; the app enables SSL for `DATABASE_URL` by default.

## Notes

- If you use **only** `DATABASE_URL`, the app will use it and SSL will be enabled (required for Neon/Supabase).
- To disable SSL (e.g. for a local DB), set `DB_SSL=false` in `.env`.
- Never commit `.env` or share your `DATABASE_URL`; it contains your password.

## Troubleshooting: ENOTFOUND (host not found)

If you see `getaddrinfo ENOTFOUND db.xxx.supabase.co`:

1. **Run without DB for now** – In `.env` set `START_WITHOUT_DB=true`. The server will start; `/health` works; auth/DB routes will fail until the DB is reachable.
2. **Try Session pooler** – In Supabase Dashboard → **Project Settings → Database**, under "Connection string" choose **Session mode** (port 6543) and use that URL as `DATABASE_URL`. Sometimes the pooler host resolves when the direct host does not.
3. **Check network** – Try another network or DNS (e.g. 8.8.8.8). Restore the project if it was paused.
4. **When DB works** – Set `START_WITHOUT_DB=false` (or remove it) so the app connects to the database on startup.
