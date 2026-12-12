# Library Management System – Backend API

This folder contains the backend API for the Library Management System, built with **NestJS, TypeScript, Prisma ORM, and PostgreSQL**.

## Features

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization for Patrons and Librarians.
- Book and genre management.
- Book search and pagination.
- Reading list support.
- Borrowing request management.
- Library space booking and booking management.
- Booking conflict prevention.
- Overdue fine calculation.

## Technologies

- NestJS
- TypeScript
- Node.js
- Prisma ORM
- PostgreSQL
- JSON Web Tokens (JWT)
- bcrypt
- class-validator and class-transformer
- Jest

## Project Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL database

### Installation

From the `api` directory, run:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the `api` directory.

Configure the following variables:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_jwt_secret"
```

Do not commit your actual `.env` file or expose database credentials.

### Database Setup

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate dev
```

### Start the Backend

Development:

```bash
npm run start:dev
```

Production:

```bash
npm run build
npm run start:prod
```

## Testing

Run backend unit tests:

```bash
npm test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Run test coverage:

```bash
npm run test:cov
```

## Deployment

The backend is deployed on Render and uses a Neon PostgreSQL database.

**Live Backend API:**

https://library-management-system-1-iov9.onrender.com

The backend deployment instructions are available in the root `DEPLOYMENT.md` file.

## Main Repository

For the complete application, including the React frontend, screenshots, project documentation, and deployment information, see the main repository:

https://github.com/mahli886/library-management-system