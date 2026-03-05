# Postman – How to Test the HRMS API

Use these steps in **Postman** to check that the server is running and to test registration, login, and role-based access.

**Base URL:** `http://localhost:3001` (or your `PORT` from `.env`)

**Important:** **Register** and **Login** must use **POST** (select **POST** in the method dropdown). Using GET will return "Route not found" or "Method not allowed."

---

## Step 1: Check if the server is running

1. In Postman, create a new request.
2. Set **Method** to **GET**.
3. Set **URL** to: `http://localhost:3001/health`
4. Click **Send**.

**Expected:** Status **200 OK**, body like:
```json
{
  "success": true,
  "message": "HRMS API is running."
}
```

If you get "Could not get response" or connection error, start the server with `npm start` and try again.

---

## Step 2: Register a user

1. Set **Method** to **POST** (dropdown next to the URL – do not use GET).
2. **URL:** `http://localhost:3001/api/auth/register`
3. Open the **Body** tab → choose **raw** → type **JSON**.
4. Paste:
```json
{
  "name": "Admin User",
  "email": "admin@hrms.com",
  "password": "admin123",
  "role": "admin"
}
```
5. Click **Send**.

**Expected:** Status **201 Created**, body with `user` (id, name, email, role, no password).

![Postman – Register (Manager)](API_Testing_Manager_Register.png)

*If the database is not connected (START_WITHOUT_DB=true), you may get a 500 error; connect the DB first for this to work.*

---

## Step 3: Login and get a token

1. Set **Method** to **POST** (not GET).
2. **URL:** `http://localhost:3001/api/auth/login`
3. **Body** → **raw** → **JSON**:
```json
{
  "email": "admin@hrms.com",
  "password": "admin123"
}
```
4. Click **Send**.

**Expected:** Status **200 OK**, body like:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "Admin User",
    "email": "admin@hrms.com",
    "role": "admin"
  }
}
```

5. **Copy the `token` value** from the response (the long string starting with `eyJ...`). You will use it in the next step.

---

## Step 4: Call a protected route with the token

1. **Method:** **GET**
2. **URL:** `http://localhost:3001/api/test/admin-only`
3. Open the **Headers** tab. Add (or in Authorization tab choose Type **Bearer Token** and paste the token):
   - **Key:** `Authorization`
   - **Value:** `Bearer <paste your token here>`
   
   Example: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

4. Click **Send**.

**Expected:** Status **200 OK**, body like:
```json
{
  "success": true,
  "message": "Admin access granted.",
  "user": { "id": "...", "email": "admin@hrms.com", "role": "admin" }
}
```

![Postman – Admin-only endpoint](Admin_Test_Endpoint.png)

If you send no token or a wrong token, you get **401 Unauthorized**. If you use an employee token on this admin-only route, you get **403 Forbidden**.

---

## Quick reference – all endpoints

| What              | Method | URL |
|-------------------|--------|-----|
| Health check      | GET    | `http://localhost:3001/health` |
| Register          | POST   | `http://localhost:3001/api/auth/register` |
| Login             | POST   | `http://localhost:3001/api/auth/login` |
| Admin only        | GET    | `http://localhost:3001/api/test/admin-only` (need token) |
| Manager only      | GET    | `http://localhost:3001/api/test/manager-only` (need token) |
| Employee only     | GET    | `http://localhost:3001/api/test/employee-only` (need token) |
| Admin or Manager  | GET    | `http://localhost:3001/api/test/admin-manager` (need token) |

For **Register** and **Login**, use the **Body** tab → **raw** → **JSON** with the examples above.  
For **test** routes, add the header: **Authorization:** `Bearer <your_token>`.

---

## Import the Postman collection (optional)

You can import the ready-made collection so you don’t have to type URLs and bodies:

1. In Postman: **Import** → **File** → choose `HRMS-API.postman_collection.json` from this project.
2. The collection will have a variable **baseUrl** = `http://localhost:3001`. Change it if your server runs on another port.
3. Run **Health check** first, then **Register**, then **Login**.
4. After **Login**, copy the `token` from the response and set it in the collection (or in the **Authorization** tab of the protected requests) as **Bearer Token** with value `{{token}}` if you add a collection variable `token`.

See **POSTMAN_TEST_SCENARIOS.md** for more test cases (duplicate registration, wrong password, role-based access).
