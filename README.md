# 📚 Library Management System

A full-stack Library Management System built with **React, NestJS, TypeScript, Prisma ORM, and PostgreSQL**.

The application provides a digital platform for managing library resources, personal reading lists, borrowing requests, and library space bookings. It includes secure authentication, role-based authorization, automated overdue fine calculation, and a dedicated librarian management interface.

## 🌐 Live Application

- **Frontend:** https://library-management-system-rose-six.vercel.app
- **Backend API:** https://library-management-system-1-iov9.onrender.com
- **GitHub Repository:** https://github.com/mahli886/library-management-system

## 🌍 Sustainable Development Goal

This project supports **United Nations Sustainable Development Goal 4 (SDG 4): Quality Education**.

It promotes access to learning resources through digital book management, reading lists, borrowing services, and library space reservations.

## ✨ Features

### 1. Authentication and Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access for Patrons and Librarians.
- Protected application routes and API endpoints.

### 2. Book and Genre Management
- View the book catalogue.
- Search for books.
- Browse books by genre.
- Add, edit, and delete books.
- Create, update, and delete genres.
- Paginated book listings.

### 3. Personal Reading List
- Add books to a personal reading list.
- Remove books from the list.
- Maintain separate reading lists for different users.

### 4. Borrowing Management
- Patrons can submit borrowing requests.
- Librarians can review requests.
- Librarians can approve or reject requests.
- Manage borrowing and return statuses.
- Calculate overdue fines automatically.

### 5. Library Space Booking
- View available library spaces.
- Submit space booking requests.
- View personal booking history.
- Librarians can confirm or cancel bookings.
- Prevent conflicting bookings for the same space and time.

### 6. Librarian Dashboard
- Manage books and genres.
- Review borrowing requests.
- Manage library space bookings.
- Control important library operations.

## 🛠️ Technologies Used

### Frontend
- React
- JavaScript
- Vite
- React Router
- React Context API
- CSS

### Backend
- NestJS
- TypeScript
- Node.js
- Prisma ORM
- JWT
- bcrypt
- class-validator
- class-transformer

### Database and Deployment
- PostgreSQL
- Neon Database
- Render (Backend Hosting)
- Vercel (Frontend Hosting)

### Testing
- Vitest
- Jest
- React Testing Library
- NestJS Testing Utilities

## 🏗️ System Architecture

The application uses a client-server architecture.

1. Users interact with the React frontend.
2. The frontend communicates with the NestJS backend through REST API endpoints.
3. The backend handles authentication, authorization, validation, and application logic.
4. Prisma ORM communicates with the PostgreSQL database.
5. The frontend and backend are deployed separately using Vercel and Render.

## 🗄️ Database

The application uses PostgreSQL with Prisma ORM.

The database supports the main application entities, including:

- Users
- Books
- Genres
- Borrowing Requests
- Library Spaces
- Bookings

Relationships between these entities support user accounts, book management, borrowing workflows, and space reservations.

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
├──