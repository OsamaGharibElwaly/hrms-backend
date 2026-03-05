# API Test Samples – Manager, Employee, Admin-Manager

Use these samples in Postman to test role-based access. **Base URL:** `http://localhost:3001`

---

## 1. Register users (one per role)

### Register Admin

- **Method:** `POST`
- **URL:** `http://localhost:3001/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**

```json
{
  "name": "Admin User",
  "email": "admin@hrms.com",
  "password": "admin123",
  "role": "admin"
}
```

---

### Register Manager

- **Method:** `POST`
- **URL:** `http://localhost:3001/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**

```json
{
  "name": "Manager User",
  "email": "manager@hrms.com",
  "password": "manager123",
  "role": "manager"
}
```

---

### Register Employee

- **Method:** `POST`
- **URL:** `http://localhost:3001/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**

```json
{
  "name": "Employee User",
  "email": "employee@hrms.com",
  "password": "employee123",
  "role": "employee"
}
```

---

## 2. Login (get token per role)

After each login, **copy the `token`** from the response and use it in the **Authorization** header for protected routes.

### Login as Admin

- **Method:** `POST`
- **URL:** `http://localhost:3001/api/auth/login`
- **Body (raw JSON):**

```json
{
  "email": "admin@hrms.com",
  "password": "admin123"
}
```

**Use the returned token for:** Admin-only and Admin-Manager tests.

---

### Login as Manager

- **Method:** `POST`
- **URL:** `http://localhost:3001/api/auth/login`
- **Body (raw JSON):**

```json
{
  "email": "manager@hrms.com",
  "password": "manager123"
}
```

**Use the returned token for:** Manager-only and Admin-Manager tests.

---

### Login as Employee

- **Method:** `POST`
- **URL:** `http://localhost:3001/api/auth/login`
- **Body (raw JSON):**

```json
{
  "email": "employee@hrms.com",
  "password": "employee123"
}
```

**Use the returned token for:** Employee-only tests.

---

## 3. Protected routes – Manager

**Header:** `Authorization: Bearer <paste_manager_token_here>`

### Manager only (should succeed – 200)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/manager-only`
- **Headers:** `Authorization: Bearer <manager_token>`

**Expected:** `200 OK` – `"message": "Manager access granted."`

### Admin only (should fail – 403)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/admin-only`
- **Headers:** `Authorization: Bearer <manager_token>`

**Expected:** `403 Forbidden` – `"message": "Access denied. Admin role required."`

### Admin or Manager (should succeed – 200)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/admin-manager`
- **Headers:** `Authorization: Bearer <manager_token>`

**Expected:** `200 OK` – `"message": "Admin or Manager access granted."`

---

## 4. Protected routes – Employee

**Header:** `Authorization: Bearer <paste_employee_token_here>`

### Employee only (should succeed – 200)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/employee-only`
- **Headers:** `Authorization: Bearer <employee_token>`

**Expected:** `200 OK` – `"message": "Employee access granted."`

### Admin only (should fail – 403)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/admin-only`
- **Headers:** `Authorization: Bearer <employee_token>`

**Expected:** `403 Forbidden` – `"message": "Access denied. Admin role required."`

### Admin or Manager (should fail – 403)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/admin-manager`
- **Headers:** `Authorization: Bearer <employee_token>`

**Expected:** `403 Forbidden` – `"message": "Access denied. Admin or Manager role required."`

---

## 5. Protected routes – Admin-Manager (Admin token)

**Header:** `Authorization: Bearer <paste_admin_token_here>`

### Admin only (should succeed – 200)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/admin-only`
- **Headers:** `Authorization: Bearer <admin_token>`

**Expected:** `200 OK` – `"message": "Admin access granted."`

### Admin or Manager (should succeed – 200)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/admin-manager`
- **Headers:** `Authorization: Bearer <admin_token>`

**Expected:** `200 OK` – `"message": "Admin or Manager access granted."`

### Manager only (should fail – 403)

- **Method:** `GET`
- **URL:** `http://localhost:3001/api/test/manager-only`
- **Headers:** `Authorization: Bearer <admin_token>`

**Expected:** `403 Forbidden` – `"message": "Access denied. Manager role required."`

---

## Quick reference

| Role    | Can access                    | Cannot access   |
|--------|--------------------------------|------------------|
| Admin  | admin-only, admin-manager      | manager-only, employee-only |
| Manager| manager-only, admin-manager    | admin-only, employee-only    |
| Employee | employee-only only           | admin-only, manager-only, admin-manager |

**No token or invalid token:** `401 Unauthorized` – `"Access denied. No token provided."` or `"Invalid token."`
