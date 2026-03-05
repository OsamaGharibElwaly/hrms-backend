# Why "ENOTFOUND" and What to Do

After connecting, your Supabase project will show tables like this (created by the app when it syncs):

![Supabase database tables](DB_Supabase_Tables_From_Website.png)

## What the error means

**`getaddrinfo ENOTFOUND db.elpknqbyvbsdndrciljx.supabase.co`**

Your computer cannot find the Supabase database host. The DNS lookup for `db.elpknqbyvbsdndrciljx.supabase.co` failed. Common causes:

1. **Supabase project is paused** – Free-tier projects pause after a period of inactivity. The host is turned off.
2. **Network or DNS** – Your ISP, firewall, or VPN might block or fail to resolve Supabase.
3. **Wrong or old host** – The project was recreated or the host in `.env` is outdated.

---

## What to do (in order)

### Step 1: Restore the Supabase project (if paused)

1. Open **https://supabase.com/dashboard** and sign in.
2. Open your project (the one with ref `elpknqbyvbsdndrciljx`).
3. If you see **“Project paused”** or **“Restore project”**, click **Restore project** and wait until it’s running.
4. Try again: `npm start`.  
   If it still fails, continue to Step 2.

### Step 2: Use the Session pooler (recommended when direct gives ENOTFOUND)

The app tries **`DATABASE_POOLER_URL`** first if set, then **`DATABASE_URL`**. The pooler often uses a different host that resolves when the direct one does not.

![Supabase Session pooler](DB_Session_Pooler.png)

1. In Supabase: **Project Settings** (gear) → **Database**.
2. Under **Connection string**, select **URI**, then **Session pooler** (port 6543).
3. Copy the full URI (user is often `postgres.elpknqbyvbsdndrciljx`, host like `aws-0-XX.pooler.supabase.com`).
4. In your project, open **`.env`**.
5. Add or uncomment **`DATABASE_POOLER_URL`** and set it to that URI.  
   If your password contains `#`, use `%23` in the URL.  
   Example:
   ```env
   DATABASE_POOLER_URL=postgresql://postgres.elpknqbyvbsdndrciljx:Criticalpoint1%23_%23@aws-0-us-east-1.pooler.supabase.com:6543/postgres?sslmode=require
   ```
6. Keep **`START_WITHOUT_DB=false`**.
7. Run **`npm start`** again.

### Step 3: Try Google DNS (Windows)

Your PC might be using a DNS that doesn’t resolve Supabase well.

1. Open **Settings** → **Network & Internet** → **Ethernet** or **Wi‑Fi** → your connection → **Edit** under “DNS”.
2. Set **Preferred DNS** to `8.8.8.8` and **Alternate** to `8.8.4.4`. Save.
3. In a new terminal, run `npm start` again.

### Step 4: Try another network

- Use mobile hotspot or another Wi‑Fi.
- If you’re on a corporate or school network, try from home (they often block cloud DB hosts).

---

## Run the server without the database (temporary)

If you only need the server to start while you fix the connection:

1. In **`.env`** set:
   ```env
   START_WITHOUT_DB=true
   ```
2. Run `npm start`.

The server will start. **`/health`** will work; **`/api/auth/register`** and **`/api/auth/login`** will fail until the database is reachable.

When the database works (Steps 1–3), set **`START_WITHOUT_DB=false`** and restart so the app uses the DB.
