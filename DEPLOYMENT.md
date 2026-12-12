# Library Management System – Deployment Guide

## 1. Project Overview

The Library Management System is a full-stack web application built with:

- Frontend: React and Vite
- Backend: NestJS and TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Authentication: JWT and bcrypt

The application supports user authentication, book and genre management, reading lists, borrowing requests, fines, and study-space bookings.

## 2. Live Application

- Frontend (Vercel): https://library-management-system-rose-six.vercel.app
- Backend (Render): https://library-management-system-1-iov9.onrender.com
- Database: Neon PostgreSQL

## 3. Database Deployment – Neon

1. Create a PostgreSQL project using Neon.
2. Obtain the database connection string.
3. Configure the connection string as the `DATABASE_URL` environment variable in Render.
4. Ensure the database connection uses SSL.
5. Run Prisma migrations during backend deployment.

The database connection string must remain private and must never be committed to GitHub.

## 4. Backend Deployment – Render

### Configuration

- Platform: Render
- Root Directory: `api`
- Runtime: Node.js

### Build Command

```bash
npm install && npm run build
```

### Start Command

```bash
npx prisma migrate deploy && npm run start:prod
```

### Environment Variables

Configure these variables in the Render dashboard:

| Variable | Description |
|---|---|
| DATABASE_URL | Neon PostgreSQL connection string |
| JWT_SECRET | Secret used to sign authentication tokens |

Never publish actual environment variable values.

## 5. Frontend Deployment – Vercel

### Configuration

- Platform: Vercel
- Root Directory: `client`
- Framework: Vite

### Environment Variable

Configure the following variable in Vercel:

| Variable | Value |
|---|---|
| VITE_API_URL | https://library-management-system-1-iov9.onrender.com |

Add the variable to the required deployment environments.

Deploy the frontend through Vercel after configuring the environment variable.

## 6. Local Development Setup

### Requirements

- Node.js
- npm
- PostgreSQL database
- Git

### Clone the Repository

```bash
git clone https://github.com/mahli886/library-management-system.git
cd library-management-system
```

### Backend Setup

```bash
cd api
npm install
```

Create an `.env` file inside the `api` directory and configure:

```env
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_secret_key
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate deploy
```

Start the backend:

```bash
npm run start:dev
```

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

## 7. Testing and Production Builds

### Backend Tests

```bash
cd api
npm test -- --runInBand
```

### Frontend Tests

```bash
cd client
npm test -- --run
```

### Backend Production Build

```bash
cd api
npm run build
```

### Frontend Production Build

```bash
cd client
npm run build
```

## 8. Security Notes

- Database credentials must be stored in environment variables.
- JWT secrets must never be committed to GitHub.
- Passwords are hashed using bcrypt.
- Protected API endpoints require JWT authentication.
- Librarian-only operations are restricted using role-based authorization.
- Environment files containing secrets must be excluded from Git.

## 9. Deployment Verification

After deployment:

1. Open the frontend application.
2. Register and log in as a user.
3. Verify book browsing and reading-list functionality.
4. Verify borrowing requests.
5. Verify space booking functionality.
6. Log in as a librarian and test book and genre management.
7. Verify librarian approval and booking management.
8. Confirm that the frontend communicates successfully with the backend.