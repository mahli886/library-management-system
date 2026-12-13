# 📚 Library Management System

A full-stack Library Management System built with **React, NestJS, TypeScript, Prisma ORM, and PostgreSQL**.

The application provides a digital platform for managing library resources, personal reading lists, borrowing requests, and library space bookings. It includes secure authentication, role-based authorization, automated overdue fine calculation, and a dedicated librarian management interface.

## 🌐 Live Application

- **Frontend:** https://library-management-system-rose-six.vercel.app
- **Backend API:** https://library-management-system-1-iov9.onrender.com
- **GitHub Repository:** https://github.com/mahli886/library-management-system

## 🌍 Sustainable Development Goals (SDG) Alignment

This project supports the United Nations Sustainable Development Goals:

### SDG 4: Quality Education

The system contributes to inclusive and equitable quality education by:

- Making library resources easier to discover and access.
- Helping users organize personal reading lists.
- Simplifying book borrowing and library services.
- Supporting access to educational materials.

### SDG 10: Reduced Inequalities

The system supports reduced inequalities by:

- Providing a centralized platform for library resources.
- Making library services more accessible through a digital platform.
- Supporting equal access to educational resources.
- Helping libraries manage resources and services efficiently.

## ✨ Features

### 🔐 Authentication and Authorization

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Separate Patron and Librarian permissions.
- Protected routes and API endpoints.

### 📚 Book and Genre Management

- Browse available books.
- View book details.
- Search books.
- Filter books by genre.
- Paginated book listings.
- Create, update, and delete books.
- Manage book genres.
- Track total book copies.

### 📖 Personal Reading List

- Add books to a personal reading list.
- Remove books from the reading list.
- Maintain individual reading lists for each user.

### 📦 Borrowing Management

- Submit book borrowing requests.
- View borrowing request status.
- Librarians can approve or reject requests.
- Track borrowing records.
- Automatically calculate overdue fines.

### 🏛️ Library Space Booking

- View available library spaces.
- Submit space booking requests.
- View personal booking history.
- Librarians can confirm or cancel bookings.
- Prevent conflicting bookings.

### 📊 Librarian Dashboard

- Manage books and genres.
- Review borrowing requests.
- Approve or reject borrowing requests.
- Manage library space bookings.
- View and manage library activities.

## 🛠️ Technologies Used

### Frontend

- React
- JavaScript
- Vite
- React Router
- Context API
- CSS

### Backend

- NestJS
- TypeScript
- Node.js
- Prisma ORM
- JWT Authentication
- bcrypt
- class-validator
- class-transformer

### Database

- PostgreSQL
- Neon Database

### Deployment

- Vercel – Frontend hosting
- Render – Backend hosting
- Neon – PostgreSQL database hosting

### Testing

- Vitest
- Jest
- React Testing Library
- NestJS Testing Utilities

## 🏗️ System Architecture

The application follows a client-server architecture.

```text
             USER
               |
               v
       REACT FRONTEND
           (Vercel)
               |
               | HTTP Requests
               v
        NESTJS REST API
           (Render)
               |
               v
      APPLICATION LOGIC
               |
       -----------------
       |       |       |
       v       v       v
      AUTH  VALIDATION BUSINESS
                     LOGIC
               |
               v
           PRISMA ORM
               |
               v
          POSTGRESQL
             (Neon)
```

The React frontend communicates with the NestJS backend through REST API endpoints. The backend handles authentication, authorization, validation, and business logic. Prisma ORM manages database operations with PostgreSQL.

## 🗄️ Database

The application uses PostgreSQL hosted on Neon.

The database manages the main entities required for the library system, including:

- Users
- Books
- Genres
- Borrowing Requests
- Library Spaces
- Bookings

Prisma ORM provides database access and schema management.

## 📸 Application Screenshots

The following screenshots demonstrate the main features and interfaces of the Library Management System.

### 1. Home Page

![Home Page](screenshots/home-page.png)

### 2. Login Page

![Login Page](screenshots/login-page.png)

### 3. Book Details

![Book Details](screenshots/book-details.png)

### 4. Book Management

![Book Management](screenshots/book-management.png)

### 5. Reading List

![Reading List](screenshots/reading-list.png)

### 6. Borrow Requests

![Borrow Requests](screenshots/borrow-requests.png)

### 7. Space Booking

![Space Booking](screenshots/booking-space.png)

### 8. Space Booking Management

![Space Booking Management](<screenshots/space-boking management.png>)

### 9. Booking History

![Booking History](screenshots/booking-history.png)

## 📁 Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   ├── src/
│   ├── test/
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── screenshots/
│   ├── home-page.png
│   ├── login-page.png
│   ├── book-details.png
│   ├── book-management.png
│   ├── reading-list.png
│   ├── borrow-requests.png
│   ├── booking-space.png
│   ├── space-boking management.png
│   ├── booking-history.png
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL database or a Neon database connection
- Git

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

Configure your database connection and authentication secret.

Example:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_secret"
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate deploy
```

Start the backend development server:

```bash
npm run start:dev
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

Create a `.env` file and configure the backend API URL:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at the local URL displayed in your terminal.

## 🧪 Testing

The project includes automated testing for both the frontend and backend.

### Backend Testing

Navigate to the API directory:

```bash
cd api
```

Run unit tests:

```bash
npm test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Generate test coverage:

```bash
npm run test:cov
```

### Frontend Testing

Navigate to the client directory:

```bash
cd client
```

Run frontend tests:

```bash
npm test
```

## 🏗️ Production Build

Both the frontend and backend can be built for production.

### Backend Build

```bash
cd api
npm run build
```

### Frontend Build

```bash
cd client
npm run build
```

## 🔍 Code Quality

The project uses Oxlint to check code quality.

### Backend

```bash
cd api
npm run lint
```

### Frontend

```bash
cd client
npm run lint
```

## ☁️ Deployment

The application is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend API | Render |
| PostgreSQL Database | Neon |

The frontend communicates with the deployed backend through the `VITE_API_URL` environment variable.

The backend connects to the PostgreSQL database using its configured `DATABASE_URL`.

## 🔒 Security

Security features include:

- Password hashing with bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Protected backend routes.
- Input validation.
- Environment variables for sensitive configuration.

Sensitive credentials and environment files should never be committed to the public GitHub repository.

## 🎯 Project Objectives

The main objectives of this project are to:

1. Develop a functional digital library management platform.
2. Improve the accessibility and management of library resources.
3. Provide secure authentication and role-based access.
4. Simplify borrowing and library space booking processes.
5. Support educational access in alignment with the United Nations Sustainable Development Goals.

## 👩‍💻 Author

**Mahlet Abay**

GitHub: https://github.com/mahli886

---

⭐ If you find this project useful, feel free to explore the repository and its features.