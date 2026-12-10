# 📚 Library Management System

A full-stack Library Management System built with **NestJS, React, Prisma ORM, and PostgreSQL**. The application allows users to browse books, search the catalog, filter by genre, and view individual book details. It also includes authentication and role-based access control.

## 🌐 Live Demo

- **Frontend:** https://client-zeta-nine-38.vercel.app/
- **Backend API:** https://library-management-system-wdix.onrender.com

## ✨ Features

### Frontend
- Browse available books.
- Search books by title or author.
- Filter books by genre.
- Sort books by title or author.
- Paginated book listings.
- View individual book details.
- Responsive user interface.

### Backend
- RESTful API built with NestJS.
- User registration and login.
- Password hashing using bcrypt.
- JWT authentication.
- Role-based authorization.
- Complete Genre CRUD operations.
- Book CRUD operations.
- Book search and genre filtering.
- Pagination support.
- DTO validation.
- PostgreSQL database integration.

### User Roles
- **PATRON:** Can access the library catalog.
- **LIBRARIAN:** Has permission to create, update, and delete books.

## 🛠️ Technologies Used

### Frontend
- React
- Vite
- JavaScript
- React Router
- CSS

### Backend
- NestJS
- TypeScript
- Node.js
- Prisma ORM
- PostgreSQL (Neon)
- JWT
- bcrypt
- class-validator

### Deployment
- Vercel (Frontend)
- Render (Backend)
- Neon (Database)

## 🗄️ Database Schema

The database contains three main models:

- **User:** Stores user information, including name, email, password, and role.
- **Genre:** Stores book categories and descriptions.
- **Book:** Stores book information, including title, author, ISBN, publication year, total copies, and availability.

The User model uses a Role enum with two roles: `PATRON` and `LIBRARIAN`.

## Database Relationships

The Book model references the Genre model through a foreign key called `genreId`.

This creates a one-to-many relationship: one genre can have many books, while each book belongs to one genre.

This structure:

1. Avoids repeating genre information.
2. Maintains data consistency.
3. Uses foreign keys to ensure valid relationships.
4. Allows books and genres to be managed independently.

## 🔐 Authentication and Authorization

The application uses JWT authentication to secure protected endpoints.

- Passwords are hashed using bcrypt.
- JWT tokens are issued after successful login.
- JwtAuthGuard protects authenticated routes.
- RolesGuard restricts librarian operations.
- Only users with the LIBRARIAN role can create, update, or delete books.

## 🚀 Local Installation

### Prerequisites

- Node.js
- npm
- PostgreSQL database

### 1. Clone the Repository

```bash
git clone https://github.com/mahli886/library-management-system.git
```

```bash
cd library-management-system
```

### 2. Set Up the Backend

```bash
cd api
npm install
```

Create an `.env` file inside the `api` directory:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
```

Generate Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

Seed the database:

```bash
npx prisma db seed
```

Start the backend:

```bash
npm run start:dev
```

The backend runs locally at:

`http://localhost:3000`

### 3. Set Up the Frontend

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

The frontend runs locally at:

`http://localhost:5173`

## 🔄 Database Migration and Seeding

Prisma migrations manage the PostgreSQL database schema.

The seed script (`prisma/seed.ts`) inserts four genres and sixteen books.

The seed script uses upsert operations to avoid creating duplicate records when executed multiple times.

## 📡 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Log in |
| GET | `/books` | Get books |
| GET | `/books/:id` | Get a specific book |
| POST | `/books` | Create a book (Librarian) |
| PATCH | `/books/:id` | Update a book (Librarian) |
| DELETE | `/books/:id` | Delete a book (Librarian) |
| GET | `/genres` | Get all genres |

The books endpoint supports search, genre filtering, and pagination.

## 📁 Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── auth/
│       ├── books/
│       ├── genres/
│       └── prisma/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

## 🔒 Environment Variables

Never commit real `.env` files, database credentials, or JWT secrets to GitHub.

The application uses environment variables for database connections, authentication, and frontend-backend communication.

## 👩‍💻 Author

**Mahli**

GitHub: https://github.com/mahli886

---

Built as a full-stack Library Management System project.