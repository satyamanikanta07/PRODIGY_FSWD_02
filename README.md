# Employee Management System (MERN)

A full-stack admin application with JWT authentication and employee CRUD. The employee list supports name search, department filtering, pagination, and delete confirmation.

## Prerequisites

- Node.js 20 or newer and npm
- MongoDB 7+ running locally, or a MongoDB Atlas connection string
- Postman (optional, for API testing)

## Installation

### 1. Configure and start the backend

```bash
cd backend
npm install
```

Edit `backend/.env` for your environment. At minimum, replace `JWT_SECRET` with a long random value and update `MONGO_URI` if MongoDB is not local.

```bash
npm run dev
```

The API starts at `http://localhost:5000`. A health check is available at `GET /api/health`.

### 2. Configure and start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

The frontend defaults to `http://localhost:5000/api`. To use another API URL, copy `.env.example` to `.env.local` and edit it.

```bash
npm run dev
```

Open `http://localhost:5173`, register an admin, and sign in. Authentication tokens and basic admin details are kept in `localStorage`; logout clears both values.

## Production build

```bash
cd frontend
npm run build
npm run preview
```

For production, set a strong `JWT_SECRET`, use an allow-listed `CLIENT_URL`, serve over HTTPS, and do not commit `backend/.env`.

## API

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Register an admin |
| POST | `/api/auth/login` | No | Log in and receive a JWT |
| GET | `/api/employees` | Bearer JWT | List employees |
| GET | `/api/employees/:id` | Bearer JWT | Get one employee |
| POST | `/api/employees` | Bearer JWT | Add an employee |
| PUT | `/api/employees/:id` | Bearer JWT | Replace editable employee fields |
| DELETE | `/api/employees/:id` | Bearer JWT | Delete an employee |

List query parameters:

- `page` (default `1`)
- `limit` (default `10`, maximum `100`)
- `search` (case-insensitive full-name search)
- `department` (exact department filter)

All employee endpoints require `Authorization: Bearer <token>`.

## Postman

Import [`postman/Employee-Management-System.postman_collection.json`](postman/Employee-Management-System.postman_collection.json). Run **Register Admin** or **Login Admin** first; their test scripts automatically store the JWT as the collection variable `token`. After creating an employee, copy its `_id` into the `employeeId` collection variable to use the details, update, and delete requests.

## Project structure

```text
employee-management-system/
├── backend/
│   ├── config/db.js
│   ├── controllers/{authController,employeeController}.js
│   ├── middleware/authMiddleware.js
│   ├── models/{User,Employee}.js
│   ├── routes/{authRoutes,employeeRoutes}.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
└── postman/
    └── Employee-Management-System.postman_collection.json
```
