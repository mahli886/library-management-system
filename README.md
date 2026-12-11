# Library Management System

A full-stack Library Management System built with **NestJS, React, Prisma ORM, and PostgreSQL**.

The application allows users to browse a library catalogue, search for books, filter books by genre, view book details, and manage a personal reading list. It also provides user authentication and role-based access control.

## Features

### Backend
- User registration and login.
- Password hashing using bcrypt.
- JWT authentication.
- Role-based access control (PATRON and LIBRARIAN).
- Genre CRUD operations.
- Book CRUD operations.
- Search books by title or author.
- Filter books by genre.
- Pagination.
- Input validation.
- Protected API endpoints.

### Frontend
- Browse the book catalogue.
- Search and filter books.
- View individual book details.
- User registration and login.
- Protected routes.
- Personal reading list.
- Add and remove books from the reading list.
- Reading list persistence using localStorage.
- Library space booking form.
- Responsive user interface.

## Technologies Used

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
- PostgreSQL
- JWT
- bcrypt
- class-validator

### Deployment
- Vercel – Frontend
- Render – Backend
- Neon – PostgreSQL Database

## Database Design

The database contains three main models.

### User

Stores registered user information:
- id
- name
- email
- password
- role

The User model uses a Role enum with two roles:
- `PATRON`
- `LIBRARIAN`

Passwords are hashed using bcrypt before being stored.

### Genre

Stores book categories:
- id
- name
- description

### Book

Stores information about library books:
- id
- title
- author
- ISBN
- publishedYear
- totalCopies
- available
- genreId

## Database Relationships

The Book model references the Genre model through the foreign key `genreId`.

This creates a one-to-many relationship:

- One genre can contain many books.
- Each book belongs to one genre.

### Database Design Decisions

1. **Normalization:** Genres are stored separately to avoid repeating category information in every book record.
2. **Foreign keys:** The `genreId` field maintains valid relationships between books and genres.
3. **Role-based access:** The Role enum distinguishes patrons from librarians.
4. **Password security:** bcrypt protects user passwords by storing hashed passwords instead of plain text.
5. **Book inventory:** The `totalCopies` field records the total number of copies of a book, while the `available` field indicates whether the book is available.

## Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   ├── src/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── .env.example
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── postman_collection.json
│   └── postman_environment.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:
- Node.js
- npm
- PostgreSQL database

A hosted PostgreSQL database, such as Neon, can also be used.

### 1. Clone the Repository

```bash
git clone https://github.com/mahli886/library-management-system.git
```

Navigate into the project:

```bash
cd library-management-system
```

### 2. Set Up the Backend

Navigate to the API directory:

```bash
cd api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the required environment variables:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_long_random_secret"
```

Run database migrations:

```bash
npx prisma migrate deploy
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Start the backend:

```bash
npm run start:dev
```

The backend runs at:

```text
http://localhost:3000
```

### 3. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## Environment Variables

The application uses environment variables to configure the database connection, authentication, and communication between the frontend and backend.

### Backend (`api/.env`)

Required variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection string |
| `JWT_SECRET` | Secret key used for JWT authentication |

### Frontend (`client/.env`)

Required variable:

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

For deployment, configure the appropriate environment variables in Render and Vercel.

**Security:** Never commit real database credentials, JWT secrets, or `.env` files to GitHub.

## API Documentation

The backend provides the following API endpoints.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Log in a user |

### Books

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Retrieve books |
| GET | `/books/:id` | Retrieve a book |
| POST | `/books` | Create a book |
| PATCH | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

The books endpoint supports the following query parameters:

- `genreId` – Filter books by genre.
- `search` – Search by title or author.
- `page` – Select a page.
- `limit` – Set the number of results per page.

### Genres

| Method | Endpoint | Description |
|---|---|---|
| POST | `/genres` | Create a genre |
| GET | `/genres` | Retrieve all genres |
| GET | `/genres/:id` | Retrieve a genre |
| PATCH | `/genres/:id` | Update a genre |
| DELETE | `/genres/:id` | Delete a genre |

### Authorization

Book creation, updating, and deletion are restricted to users with the `LIBRARIAN` role.

Protected endpoints require a valid JWT access token.

Include the token in the request header:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## Postman Documentation

The Postman collection and environment files are available in the `docs` directory:

- `postman_collection.json`
- `postman_environment.json`

Import these files into Postman to configure and test the API endpoints.

## Reading List

Users can maintain a personal reading list by adding and removing books from the catalogue.

The reading list uses React Context API and a reducer to manage application state. It is persisted in the browser using `localStorage`, allowing the list to remain available after refreshing the page.

## Library Space Booking

The frontend includes a library space booking form where users can select a space, choose a booking date, and enter start and end times.

The form includes input validation to ensure that the end time is later than the start time.

## Deployment

The application uses the following deployment services:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon PostgreSQL

Environment variables are configured separately for the frontend and backend deployment environments.

## Security

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Role-based authorization protects restricted operations.
- Input validation is used to validate incoming data.
- Environment variables are used for sensitive configuration.
- Real credentials and secret keys should never be committed to GitHub.

## Author

**Mahli**

GitHub: [mahli886](https://github.com/mahli886)

---

Built as a full-stack Library Management System project.