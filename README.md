# HRMS Backend – Week 1: Backend Setup

Human Resource Management System backend API built with **Node.js**, **Express.js**, **Sequelize**, and **PostgreSQL**. This phase covers environment setup, database design, user registration/login, and role-based authorization.

## Screenshots

| Description | Screenshot |
|-------------|------------|
| Server running in terminal | ![VS Code Terminal](VS_CODE_Terminal.png) |
| Supabase database tables | ![Supabase Tables](DB_Supabase_Tables_From_Website.png) |
| Supabase Session pooler connection | ![Session Pooler](DB_Session_Pooler.png) |
| Postman – Manager register | ![API Testing Manager Register](API_Testing_Manager_Register.png) |
| Postman – Admin test endpoint | ![Admin Test Endpoint](Admin_Test_Endpoint.png) |

## Prerequisites

- **Node.js** (v18+ recommended)
- **PostgreSQL** – use a free online DB (e.g. [Neon](https://neon.tech) or [Supabase](https://supabase.com)) or install locally
- **npm** or **yarn**

## Project Structure

```
src/
├── config/          # Database and app configuration
├── controllers/     # Request handlers
├── middleware/      # Auth, role check, error handling
├── models/          # Sequelize models (Employee, Attendance, Leave)
├── routes/          # API route definitions
├── utils/           # Validation and helpers
└── index.js         # Application entry point
```

## Setup Instructions

### 1. Clone and install dependencies

```bash
cd Kta
npm install
```

### 2. Environment variables

Copy the example env file and set your values:

```bash
cp .env.example .env
```

Edit `.env` and configure:

**Option A – Online database (recommended, no local PostgreSQL needed)**  
- **DATABASE_URL** – Full connection string from [Neon](https://neon.tech), [Supabase](https://supabase.com), or similar.  
  See **[docs/ONLINE_DATABASE_SETUP.md](docs/ONLINE_DATABASE_SETUP.md)** for step-by-step setup.

**Option B – Local PostgreSQL**  
- **DB_HOST**, **DB_PORT**, **DB_NAME**, **DB_USER**, **DB_PASSWORD** – your local PostgreSQL connection  
- **JWT_SECRET** – Strong secret for signing tokens (change in production)  
- **JWT_EXPIRES_IN** – Token lifetime (e.g. `24h`)  
- **PORT** – Server port (default `3000`)

### 3. Create database (only for local PostgreSQL)

If not using `DATABASE_URL`, create the database:

```sql
CREATE DATABASE hrms_db;
```

(Use the same name as `DB_NAME` in `.env`.)

### 4. Run the application

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The server will:

- Connect to PostgreSQL
- Sync models (create/alter tables)
- Listen on `http://localhost:3000` (or your `PORT`)

## API Endpoints

### Health

| Method | Endpoint   | Description        |
|--------|------------|--------------------|
| GET    | /health    | API health check   |

### Authentication

| Method | Endpoint              | Description                    |
|--------|------------------------|--------------------------------|
| POST   | /api/auth/register    | Register new user              |
| POST   | /api/auth/login       | Login and get JWT              |

### Role test routes (require `Authorization: Bearer <token>`)

| Method | Endpoint                    | Allowed roles   |
|--------|-----------------------------|-----------------|
| GET    | /api/test/admin-only       | admin           |
| GET    | /api/test/manager-only     | manager         |
| GET    | /api/test/employee-only    | employee        |
| GET    | /api/test/admin-manager    | admin, manager  |

## Request / Response Examples

### Register

**POST** `/api/auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "role": "employee"
}
```

- **201 Created** – User created (response includes user without password).
- **400** – Validation failed (e.g. missing fields, short password, invalid email).
- **409** – Email already registered.

### Login

**POST** `/api/auth/login`

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

**200 OK** – Example response:

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "employee"
  }
}
```

Use the `token` in protected requests:

```
Authorization: Bearer <token>
```

## Database Models

- **Employee** – id (UUID), name, email, role (admin | manager | employee), password, timestamps
- **Attendance** – id (UUID), employee_id, date, check_in, check_out, timestamps
- **Leave** – id (UUID), employee_id, start_date, end_date, status (pending | approved | rejected), timestamps

## Testing with Postman

See **POSTMAN_TEST_SCENARIOS.md** for step-by-step test cases (registration, login, role-based access, invalid/expired tokens).

## Tech Stack

- **express** – Web framework
- **sequelize** – ORM for PostgreSQL
- **pg** – PostgreSQL driver
- **jsonwebtoken** – JWT auth
- **bcryptjs** – Password hashing
- **dotenv** – Environment variables
- **cors** – CORS handling

## Next (Week 2 & 3)

- Attendance and leave APIs
- Manager/Admin dashboards and permissions
- Additional HR features

---

## Upload to GitHub

To push this repo to GitHub (including the screenshots so they show in the markdown), see **[GITHUB_UPLOAD.md](GITHUB_UPLOAD.md)**.
