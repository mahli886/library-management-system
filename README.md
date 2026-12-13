# 📚 Library Management System

A full-stack Library Management System built with **React, NestJS, TypeScript, Prisma ORM, and PostgreSQL**.

The application provides a digital platform for managing library resources, personal reading lists, borrowing requests, and library space bookings. It includes secure authentication, role-based authorization, automated overdue fine calculation, and a dedicated librarian management interface.

## 🌐 Live Application

- **Frontend:** https://library-management-system-rose-six.vercel.app
- **Backend API:** https://library-management-system-1-iov9.onrender.com
- **GitHub Repository:** https://github.com/mahli886/library-management-system

## 🌍 Sustainable Development Goals (SDG) Alignment

The Library Management System contributes to the United Nations Sustainable Development Goals (SDGs) by improving access to educational resources, supporting inclusive learning opportunities, and making shared learning facilities easier to access and manage.

### SDG 4: Quality Education

**Goal:** Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.

The project supports SDG 4 through:

- **Digital Library Catalog:** Provides users with a searchable collection of books, making educational resources easier to discover.
- **Reading Lists:** Allows users to organize and manage their personal reading interests, encouraging independent learning and continuous education.
- **Borrowing Management:** Helps users request educational materials and enables librarians to manage borrowing activities.
- **Learning Space Reservations:** Allows users to reserve library spaces for individual study and collaborative learning.
- **Librarian Dashboard:** Helps library administrators organize educational resources and improve library operations.

**Expected Impact:** The system makes library resources easier to discover, organize, and access, supporting independent learning and educational participation.

### SDG 10: Reduced Inequalities

**Goal:** Reduce inequality within and among countries.

The project contributes to SDG 10 by:

- Providing a centralized digital platform through which users can discover available library resources.
- Supporting more organized and transparent borrowing and reservation processes.
- Providing users with a consistent way to access library services without depending entirely on manual administrative processes.
- Supporting fair management of shared learning spaces through booking conflict detection.

**Expected Impact:** By making library services more organized and accessible, the system can help reduce barriers to accessing educational resources and shared learning facilities.

### Overall Contribution

The Library Management System demonstrates how technology can support inclusive education and improve access to shared learning resources.

Its primary contribution is to **SDG 4 (Quality Education)**, while its improved access to educational resources and organized service delivery also supports **SDG 10 (Reduced Inequalities)**.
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