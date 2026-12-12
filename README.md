# 📚 Library Management System

A full-stack Library Management System built with **React, NestJS, TypeScript, Prisma ORM, and PostgreSQL**.

The application provides a digital platform for managing library resources, borrowing requests, personal reading lists, and library space bookings. It includes authentication, role-based authorization, automated overdue fine calculation, and a dedicated librarian dashboard.

## 🌍 Sustainable Development Goal

This project supports **United Nations Sustainable Development Goal 4 (SDG 4): Quality Education** by improving access to library resources and supporting reading, learning, and educational opportunities.

## 🚀 Live Application

- **Frontend:** https://library-management-system-rose-six.vercel.app
- **Backend API:** https://library-management-system-1-iov9.onrender.com
- **GitHub Repository:** https://github.com/mahli886/library-management-system

## ✨ Features

### Authentication and Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Two user roles: PATRON and LIBRARIAN.

### Book and Genre Management
- View available books.
- Search and browse the book catalogue.
- Create, update, and delete books.
- Create, update, and delete genres.
- Organize books by genre.
- Pagination for book listings.
- Restrict management operations to librarians.

### Personal Reading List
- Add books to a personal reading list.
- Remove books from the reading list.
- Keep reading lists separate for different users.
- Access the reading list after logging in.

### Borrowing Management
- Patrons can submit borrowing requests.
- Librarians can view and manage requests.
- Librarians can approve or reject requests.
- Track borrowed and returned books.
- Automatically calculate overdue fines.
- Apply a fine of 1,000 per overdue day.

### Library Space Booking
- Patrons can view available library spaces.
- Submit booking requests.
- View personal booking history.
- Prevent overlapping pending or confirmed bookings.
- Librarians can confirm or cancel bookings.
- Display booking statuses.

### Librarian Dashboard
- Manage borrowing requests.
- Manage books and genres.
- Manage library space bookings.
- Monitor library operations.

## 🛠️ Technology Stack

### Frontend
- React
- Vite
- JavaScript
- React Router
- React Context API
- CSS

### Backend
- NestJS
- TypeScript
- Node.js
- Prisma ORM
- JWT Authentication
- bcrypt
- class-validator

### Database
- PostgreSQL
- Neon Database

### Testing
- Vitest
- Jest
- React Testing Library
- NestJS Testing Utilities

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting
- Neon – PostgreSQL database hosting

## 🏗️ System Architecture

The application uses a client-server architecture.

1. The React frontend provides the user interface.
2. The frontend communicates with the NestJS backend through REST API endpoints.
3. The backend handles authentication, authorization, validation, and application logic.
4. Prisma ORM communicates with the PostgreSQL database.
5. The application uses JWT tokens to protect authenticated routes and operations.

## 🗄️ Database Design

The application uses PostgreSQL with Prisma ORM.

The main database entities include:

- **User:** Stores user account information and roles.
- **Genre:** Stores book categories.
- **Book:** Stores book information and available copy details.
- **BorrowRequest:** Tracks borrowing requests and their statuses.
- **Space:** Stores available library spaces.
- **Booking:** Stores library space booking information and statuses.

The database uses relationships between users, books, genres, borrowing requests, spaces, and bookings to maintain consistent application data.

## 📁 Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   ├── borrow-requests/
│   │   ├── bookings/
│   │   ├── spaces/
│   │   └── main.ts
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── screenshots/
│   ├── home-page.png
│   ├── login-page.png
│   ├── book-management.png
│   ├── borrow-requests.png
│   ├── space-bookings.png
│   ├── booking-history.png
│   └── reading-list.png
│
├── CONTRIBUTIONS.md
├── DEPLOYMENT.md
└── README.md
```

## 💻 Local Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- PostgreSQL database or a Neon PostgreSQL database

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

Create a `.env` file inside the `api` directory.

Add the following environment variables:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run start:dev
```

The backend runs locally on:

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

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Vite will provide a local development address, usually:

```text
http://localhost:5173
```

## 🧪 Testing

The project includes automated frontend and backend unit tests.

### Frontend Tests

Navigate to the `client` directory:

```bash
npm test
```

**Latest verified result:**
- 5 test files passed.
- 32 tests passed.

### Backend Tests

Navigate to the `api` directory:

```bash
npm test
```

**Latest verified result:**
- 7 test suites passed.
- 26 tests passed.

### Production Build Verification

Both production builds completed successfully:

**Backend:**

```bash
npm run build
```

**Frontend:**

```bash
npm run build
```

**Total verified unit tests: 58 passed.**

## ☁️ Deployment

The application is deployed using three services:

| Component | Hosting Service |
|---|---|
| React Frontend | Vercel |
| NestJS Backend | Render |
| PostgreSQL Database | Neon |

The frontend communicates with the deployed backend using the `VITE_API_URL` environment variable.

The backend uses `DATABASE_URL` and `JWT_SECRET` environment variables.

For more detailed deployment information, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## 📸 Application Screenshots

### 1. Home Page and Book Catalogue
![Home Page](./screenshots/home-page.png)

### 2. Book Details
![Book Details](./screenshots/book-details.png)

### 3. Patron Reading List
![Reading List](./screenshots/reading-list.png)

### 4. Borrowing Request Workflow
![Borrow Requests](./screenshots/borrow-requests.png)

### 5. Library Space Booking
![Space Bookings](./screenshots/space-bookings.png)

### 6. Librarian Dashboard
![Librarian Dashboard](./screenshots/book-management.png)

### 7. Booking Management
![Booking Management](./screenshots/booking-history.png)

### 8. Login Page
![Login Page](./screenshots/login-page.png)

## 👩‍💻 Project Contributions

This project was developed individually as a full-stack software engineering project.

My responsibilities included:

- Planning and designing the application.
- Developing the React frontend.
- Building REST API endpoints using NestJS.
- Designing the PostgreSQL database.
- Implementing authentication and role-based authorization.
- Developing book, genre, borrowing, and booking features.
- Implementing automated fine calculation.
- Writing and running automated tests.
- Deploying the application.
- Preparing technical documentation.

For more information, see [CONTRIBUTIONS.md](./CONTRIBUTIONS.md).

## 🎯 Conclusion

The Library Management System demonstrates the development of a full-stack web application that addresses practical library management needs.

It combines modern frontend and backend technologies to provide a secure and organized platform for managing books, borrowing activities, personal reading lists, and library space reservations.

The project supports **SDG 4: Quality Education** by promoting access to learning resources and encouraging reading and education.