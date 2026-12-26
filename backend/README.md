# Odisha Yatra — Phase 2 Authentication Backend

Backend authentication starter using Node.js, Express, MongoDB/Mongoose, bcryptjs and JWT in an HTTP-only cookie.

## Included endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Public visitor registration |
| POST | `/api/auth/login` | Login for visitor or admin |
| POST | `/api/auth/logout` | Clear session cookie |
| GET | `/api/auth/me` | Return current authenticated user |
| GET | `/api/health` | Server health check |

Public registration always assigns `role: "visitor"`. The API deliberately ignores any role supplied by the browser.

## Requirements

Use Node.js 20 or newer and MongoDB (local or Atlas).

## Setup

1. Open this `backend` folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` to your MongoDB connection string.
5. Set `JWT_SECRET` to a long random secret (at least 32 characters).
6. Keep `CLIENT_URL=http://localhost:5173` if your Vite frontend uses that URL.
7. Run `npm run dev`.

Test `http://localhost:5000/api/health`.

## Create the admin account

Set `ADMIN_NAME`, `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` (at least 12 characters) in `.env`, then run:

```bash
npm run create-admin
```

This creates an admin user only if the email does not already exist. Do not add public admin registration.

## Frontend requests

The browser must send cookies with cross-origin requests:

```js
axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});
```

Example register request:

```js
await api.post("/auth/register", {
  name: "Visitor Name",
  email: "visitor@example.com",
  password: "a-strong-password"
});
```

Example login request:

```js
await api.post("/auth/login", {
  email: "visitor@example.com",
  password: "a-strong-password"
});
```

After login, call `GET /auth/me` to restore the session on page refresh. Call `POST /auth/logout` to clear the cookie.

## Security notes

- Passwords are hashed with bcrypt before saving.
- JWT is stored in an HTTP-only cookie, not localStorage.
- Cookies are `secure` in production and `sameSite: "lax"` in this local same-site setup.
- Keep frontend and API on the same site in production, use HTTPS, and configure CSRF protection if deploying cross-site cookie authentication.
- Never commit `.env`.
- Add rate limiting, email verification, password reset and stronger input validation before production.
- Protect admin APIs using `protect` followed by `allowRoles("admin")`, e.g. `router.get("/reports", protect, allowRoles("admin"), controller)`.
- Authentication middleware is included; role middleware is ready to use on future admin routes.

## Suggested next step

Connect the existing React login/register forms to these endpoints and replace the Phase 1 demo alerts/local role selection with the authenticated user returned by the server.
