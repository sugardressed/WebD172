# WEBD 172 — Week 12 Secure Express API Demo

This project extends the Week 11C JWT demo and adds Helmet, CORS, environment configuration, server-side validation, and centralized error handling.

## Setup

1. Run `npm install`.
2. Copy `.env.example` to `.env`.
3. Add a long value for `JWT_SECRET`. node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
4. Make sure MongoDB is running locally.
5. Run `npm start` or `npm run dev`.

The API runs at `http://localhost:3000`.


### Invalid registration test

POST `/api/register`

```json
{
  "name": "",
  "email": "not-an-email",
  "password": "123"
}
```

Expected: `400 Bad Request`.

### Valid registration test

```json
{
  "name": "Test Student 5",
  "email": "student5@example.com",
  "password": "mesa12345"
}
```

### Login

POST `/api/login`

```json
{
  "email": "student@example.com",
  "password": "mesa12345"
}
```

Copy the returned JWT.

### Protected route

GET `/api/profile`

Without a token: `401 Unauthorized`.

With this header:

`Authorization: Bearer YOUR_TOKEN_HERE`

the profile should load without the password field.

## Final Pipeline

Request → Helmet → CORS → JSON Parsing → Validation → Authentication when required → Route → MongoDB → Central Error Handler → Response

This is an instructional security demo, not a complete production-security architecture.
