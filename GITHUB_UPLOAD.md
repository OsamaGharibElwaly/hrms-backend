# How to Upload This Repo to GitHub

Follow these steps to put your HRMS backend project on GitHub. The markdown files (README, POSTMAN_HOW_TO, etc.) already reference the `.png` images in this folder so they will display correctly on GitHub.

---

## Before you start

- **Do not commit `.env`** – It contains secrets (database password, JWT secret). It is already in `.gitignore`, so Git will ignore it.
- **Images** – The `.png` files in the project root (e.g. `Admin_Test_Endpoint.png`, `DB_Session_Pooler.png`) will be committed so they show in the markdown on GitHub.

---

## Step 1: Create a new repository on GitHub

1. Go to [github.com](https://github.com) and sign in.
2. Click the **+** (top right) → **New repository**.
3. Choose a **Repository name** (e.g. `hrms-backend` or `Kta`).
4. Set **Public** (or Private if you prefer).
5. **Do not** check "Add a README" or "Add .gitignore" – we already have them.
6. Click **Create repository**.

---

## Step 2: Initialize Git and push (first time)

Open a terminal in your project folder (`Kta`) and run:

```bash
# Go to project folder (if not already there)
cd d:\Osama_Work\Kta

# Initialize Git (if not already done)
git init

# Add all files (respects .gitignore – .env and node_modules won't be added)
git add .

# First commit
git commit -m "Phase 1: HRMS backend - auth, roles, Supabase, docs with screenshots"

# Rename branch to main (GitHub default)
git branch -M main

# Add your GitHub repo as remote (replace YOUR_USERNAME and YOUR_REPO with your actual repo)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main
```

Replace **YOUR_USERNAME** with your GitHub username and **YOUR_REPO** with the repository name you chose (e.g. `hrms-backend`).

---

## Step 3: If Git is already initialized

If you already ran `git init` before, just add, commit, and push:

```bash
git add .
git commit -m "Add Phase 1 backend with docs and screenshots"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

If `origin` already exists but points to the wrong URL:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## Step 4: Verify on GitHub

1. Open your repo on GitHub (e.g. `https://github.com/YOUR_USERNAME/YOUR_REPO`).
2. Check that:
   - **README.md** shows the screenshots table and content.
   - **POSTMAN_HOW_TO.md** and **WHAT_TO_DO_DATABASE.md** show the embedded images.
   - The **.png** files appear in the file list (and are **not** in .gitignore).
   - **.env** and **node_modules** are **not** in the repo (they are ignored).

---

## Images included in the docs

| File | Used in |
|------|--------|
| `VS_CODE_Terminal.png` | README.md – server running |
| `DB_Supabase_Tables_From_Website.png` | README.md, WHAT_TO_DO_DATABASE.md |
| `DB_Session_Pooler.png` | README.md, WHAT_TO_DO_DATABASE.md |
| `API_Testing_Manager_Register.png` | README.md, POSTMAN_HOW_TO.md |
| `Admin_Test_Endpoint.png` | README.md, POSTMAN_HOW_TO.md |

All image paths in the markdown are relative (e.g. `![Alt](Admin_Test_Endpoint.png)`), so they work when viewing the repo on GitHub.
