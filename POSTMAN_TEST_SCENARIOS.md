# Postman Test Scenarios – HRMS Week 1

Use these scenarios to verify registration, login, and role-based access. Set **Base URL** to `http://localhost:3000` and ensure the server is running.

---

## Scenario 1: Registration

### 1.1 Register as Admin

- **Method:** POST  
- **URL:** `{{baseUrl}}/api/auth/register`  
- **Body (raw JSON):**
  ```json
  {
    "name": "Admin User",
    "email": "admin@hrms.com",
    "password": "admin123",
    "role": "admin"
  }
  ```
- **Expected:** 201 Created, response includes user (no password). Save `user.id` and email for login.

### 1.2 Register as Manager

- **Method:** POST  
- **URL:** `{{baseUrl}}/api/auth/register`  
- **Body:**
  ```json
  {
    "name": "Manager User",
    "email": "manager@hrms.com",
    "password": "manager123",
    "role": "manager"
  }
  ```
- **Expected:** 201 Created.

### 1.3 Register as Employee

- **Method:** POST  
- **URL:** `{{baseUrl}}/api/auth/register`  
- **Body:**
  ```json
  {
    "name": "Employee User",
    "email": "employee@hrms.com",
    "password": "employee123",
    "role": "employee"
  }
  ```
- **Expected:** 201 Created.

### 1.4 Duplicate registration

- **Method:** POST  
- **URL:** `{{baseUrl}}/api/auth/register`  
- **Body:** Same as 1.1 (admin@hrms.com again).  
- **Expected:** 409 Conflict, message like "User already exists with this email."

---

## Scenario 2: Login

### 2.1 Login with valid credentials (Admin)

- **Method:** POST  
- **URL:** `{{baseUrl}}/api/auth/login`  
- **Body:**
  ```json
  {
    "email": "admin@hrms.com",
    "password": "admin123"
  }
  ```
- **Expected:** 200 OK, response has `token` and `user` (id, name, email, role). Save `token` as `adminToken` for later.

### 2.2 Login with valid credentials (Manager)

- Same as 2.1 but use `manager@hrms.com` / `manager123`. Save token as `managerToken`.

### 2.3 Login with valid credentials (Employee)

- Same as 2.1 but use `employee@hrms.com` / `employee123`. Save token as `employeeToken`.

### 2.4 Login with invalid password

- **Method:** POST  
- **URL:** `{{baseUrl}}/api/auth/login`  
- **Body:**
  ```json
  {
    "email": "admin@hrms.com",
    "password": "wrongpassword"
  }
  ```
- **Expected:** 401 Unauthorized, message "Invalid email or password."

### 2.5 Login with non-existent email

- **Body:**
  ```json
  {
    "email": "nonexistent@hrms.com",
    "password": "anypassword"
  }
  ```
- **Expected:** 401 Unauthorized, message "Invalid email or password."

---

## Scenario 3: Role-based access

Use the tokens saved from Scenario 2. Set header:

- **Key:** `Authorization`  
- **Value:** `Bearer <paste_token_here>`

### 3.1 Admin accessing admin-only endpoint

- **Method:** GET  
- **URL:** `{{baseUrl}}/api/test/admin-only`  
- **Header:** `Authorization: Bearer {{adminToken}}`  
- **Expected:** 200 OK, message "Admin access granted."

### 3.2 Manager accessing manager-only endpoint

- **Method:** GET  
- **URL:** `{{baseUrl}}/api/test/manager-only`  
- **Header:** `Authorization: Bearer {{managerToken}}`  
- **Expected:** 200 OK, message "Manager access granted."

### 3.3 Employee accessing employee-only endpoint

- **Method:** GET  
- **URL:** `{{baseUrl}}/api/test/employee-only`  
- **Header:** `Authorization: Bearer {{employeeToken}}`  
- **Expected:** 200 OK, message "Employee access granted."

### 3.4 Employee attempting admin endpoint (should fail)

- **Method:** GET  
- **URL:** `{{baseUrl}}/api/test/admin-only`  
- **Header:** `Authorization: Bearer {{employeeToken}}`  
- **Expected:** 403 Forbidden, message "Access denied. Admin role required."

### 3.5 Access without token (should fail)

- **Method:** GET  
- **URL:** `{{baseUrl}}/api/test/admin-only`  
- **Header:** Do not send `Authorization`.  
- **Expected:** 401 Unauthorized, message like "Access denied. No token provided."

### 3.6 Access with invalid/expired token

- **Method:** GET  
- **URL:** `{{baseUrl}}/api/test/admin-only`  
- **Header:** `Authorization: Bearer invalid.or.expired.token`  
- **Expected:** 401 Unauthorized, message "Invalid token." or "Token expired. Please login again."

### 3.7 Admin & Manager – admin-manager endpoint

- **GET** `{{baseUrl}}/api/test/admin-manager` with `adminToken` → 200 OK.  
- **GET** `{{baseUrl}}/api/test/admin-manager` with `managerToken` → 200 OK.  
- **GET** `{{baseUrl}}/api/test/admin-manager` with `employeeToken` → 403 Forbidden.

---

## Optional: Postman environment

Create an environment with:

- `baseUrl` = `http://localhost:3000`
- `adminToken` = (set after admin login)
- `managerToken` = (set after manager login)
- `employeeToken` = (set after employee login)

You can use a "Tests" script on the login request to auto-save the token:

```javascript
var json = pm.response.json();
if (json.token) {
  pm.environment.set("adminToken", json.token);  // or managerToken / employeeToken
}
```

Run scenarios in the order above for consistent results.
