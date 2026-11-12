# Library Management System

A backend library management system built with NestJS, Prisma ORM, and PostgreSQL.

## Technologies Used

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL (Neon)
- Node.js

## Database Schema

The database contains three main models:

- **User:** Stores user information, including name, email, password, and role.
- **Genre:** Stores book categories and descriptions.
- **Book:** Stores book information, including title, author, ISBN, publication year, and availability.

The User model uses a Role enum with two roles: PATRON and LIBRARIAN.

## Schema Decisions

The Book model references the Genre model through a foreign key called `genreId` instead of storing the genre name directly inside each book record.

This creates a one-to-many relationship: one genre can have many books, while each book belongs to one genre.

Reasons for this design:

1. Avoids repeating genre names and descriptions in every book record.
2. Maintains data consistency when a genre name changes.
3. Uses foreign keys to ensure each book references an existing genre.
4. Allows genres and books to be managed independently.

This normalized relational structure makes the database easier to maintain and extend.

## Database Migration and Seeding

Prisma migrations manage the PostgreSQL database schema.

The seed script (`api/prisma/seed.ts`) inserts:

- 4 genres
- 16 books distributed across the genres

## Environment Setup

Create an `.env` file inside the `api` directory and configure your PostgreSQL connection:

```env
DATABASE_URL="your_postgresql_connection_string"
```

Never commit your real `.env` file or database credentials to GitHub.

## Running the Project

Navigate to the API directory:

    cd api

Install dependencies:

    npm install

Start the development server:

    npm run start:dev

Build the application:

    npm run build

