# 📚 Library Management System

A full-stack Library Management System built with **React, NestJS, TypeScript, Prisma ORM, and PostgreSQL**.

The application provides a digital platform for managing library resources, borrowing requests, personal reading lists, and library space bookings. It includes authentication, role-based authorization, automated overdue fine calculation, and a dedicated librarian dashboard.

## 🌍 Sustainable Development Goal

This project supports **United Nations Sustainable Development Goal 4 (SDG 4): Quality Education**.

By providing access to library resources, supporting reading activities, and enabling users to reserve learning spaces, the application contributes to accessible learning opportunities and educational resource management.

## 🚀 Features

### 1. Authentication and Authorization
- User registration and login.
- Password hashing using bcrypt.
- JWT authentication.
- Role-based access control.
- Two user roles: PATRON and LIBRARIAN.
- Protected frontend routes and backend endpoints.

### 2. Book Catalogue Management
- Browse available books.
- View individual book details.
- Search books by title or author.
- Filter books by genre.
- Paginated book results.
- Create, update, and delete books.
- Manage book inventory.

### 3. Reading List
- Add books to a personal reading list.
- Remove books from the reading list.
- Manage reading list state using React Context API.
- Persist reading list information using localStorage.
- Submit borrowing requests from the reading list.
- View borrowing request status.

### 4. Borrowing Request Management
- Patrons can submit borrowing requests.
- The system checks available book copies before accepting requests.
- Librarians can view all borrowing requests.
- Librarians can approve or reject requests.
- Librarians can mark approved requests as borrowed.
- Librarians can mark borrowed books as returned.
- Borrowing requests include due dates.
- Automatic overdue fine calculation when books are returned late.

### 5. Library Space Booking
- Patrons can book available library spaces.
- Booking requests include start and end times.
- Server-side validation checks booking time ranges.
- Prisma findFirst checks for overlapping bookings.
- Conflicting bookings are rejected with a ConflictException.
- Librarians can view all bookings.
- Librarians can confirm or cancel bookings.

### 6. Librarian Dashboard
- View all borrowing requests.
- Approve and reject borrowing requests.
- Manage the borrowing lifecycle.
- View due dates and calculated fines.
- View all library space bookings.
- Confirm and cancel bookings.
- Access restricted to authenticated librarians.

## 🛠️ Technologies Used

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
- PostgreSQL
- JWT
- bcrypt
- class-validator

### Database and Deployment
- Neon PostgreSQL
- Vercel – Frontend hosting
- Render – Backend hosting

## 🗄️ Database Design

The application uses PostgreSQL with Prisma ORM.

The database includes the following models:

### User
Stores registered user information:
- id
- name
- email
- password
- role

Roles:
- PATRON
- LIBRARIAN

### Genre
Stores book categories:
- id
- name
- description

### Book
Stores library book information:
- id
- title
- author
- ISBN
- publishedYear
- totalCopies
- available
- genreId

### BorrowRequest
Stores patron borrowing requests, including:
- Patron information
- Book information
- Borrowing status
- Due date
- Return date
- Fine amount

### Space
Stores information about library spaces available for booking.

### Booking
Stores library space reservations, including:
- User
- Space
- Start time
- End time
- Booking status

### Database Relationships

- One genre can contain many books.
- Each book belongs to one genre.
- A user can create multiple borrowing requests.
- A book can have multiple borrowing requests.
- A user can create multiple bookings.
- A space can have multiple bookings.

### Database Design Decisions

1. **Normalization:** Genres and library spaces are stored separately to reduce duplicated information.
2. **Foreign keys:** Relationships are maintained using Prisma model relations.
3. **Role-based access:** The Role enum distinguishes patrons from librarians.
4. **Password security:** bcrypt hashes passwords before storage.
5. **Inventory management:** The totalCopies field tracks book inventory.
6. **Booking conflict prevention:** The application checks overlapping active bookings before creating a reservation.
7. **Borrowing lifecycle:** BorrowStatus tracks the progress of borrowing requests.
8. **Booking lifecycle:** BookingStatus tracks reservation progress.

## 📁 Project Structure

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
│   │   ├── borrow-requests/
│   │   │   ├── dto/
│   │   │   ├── fine-calculator.ts
│   │   │   └── fine-calculator.spec.ts
│   │   ├── bookings/
│   │   │   └── dto/
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── test/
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
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install:
- Node.js
- npm
- PostgreSQL database or a hosted PostgreSQL database such as Neon
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mahli886/library-management-system.git
```

Navigate into the project:

```bash
cd library-management-system
```

### 2. Backend Setup

Navigate to the API directory:

```bash
cd api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_long_random_secret"
```

Generate Prisma Client:

```bash
npx prisma generate
```

Apply database migrations in development:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run start:dev
```

The backend runs at:

```text
http://localhost:3000
```

### 3. Frontend Setup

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

## 🔐 Environment Variables

### Backend – api/.env

| Variable | Description |
|---|---|
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret used for JWT authentication |

### Frontend – client/.env

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |

Never commit real credentials, database connection strings, JWT secrets, or `.env` files to GitHub.

## 🔌 API Documentation

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register a user |
| POST | /auth/login | Log in a user |

### Books

| Method | Endpoint | Description |
|---|---|---|
| GET | /books | Retrieve books |
| GET | /books/:id | Retrieve a book |
| POST | /books | Create a book (Librarian) |
| PATCH | /books/:id | Update a book (Librarian) |
| DELETE | /books/:id | Delete a book (Librarian) |

Supported query parameters:
- genreId
- search
- page
- limit

### Genres

| Method | Endpoint | Description |
|---|---|---|
| POST | /genres | Create a genre |
| GET | /genres | Retrieve genres |
| GET | /genres/:id | Retrieve a genre |
| PATCH | /genres/:id | Update a genre |
| DELETE | /genres/:id | Delete a genre |

### Borrowing Requests

| Method | Endpoint | Description |
|---|---|---|
| POST | /borrow-requests | Create a borrowing request |
| GET | /borrow-requests | List all requests (Librarian) |
| GET | /borrow-requests/my-requests | View personal requests |
| PATCH | /borrow-requests/:id | Update request status (Librarian) |

### Library Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | /bookings | Create a booking |
| GET | /bookings | View all bookings (Librarian) |
| PATCH | /bookings/:id | Confirm or cancel a booking (Librarian) |

### Authorization

Protected endpoints require a valid JWT access token.

Include the token in the request header:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Book management, librarian borrowing request management, and librarian booking management are protected by role-based authorization.

## 🧮 Fine Calculation

The application includes a pure TypeScript function:

```typescript
calculateFine(dueDate, returnDate, ratePerDay)
```

It calculates overdue days and multiplies them by the configured daily fine rate.

The fine calculator has Jest unit tests covering:
- Books returned on time.
- Books returned late.

## 🧪 Testing

Backend tests are written using Jest.

Run the tests:

```bash
cd api
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run the backend production build:

```bash
npm run build
```

Build the frontend:

```bash
cd client
npm run build
```

## 📮 Postman Documentation

The Postman collection and environment files are available in the `docs` directory.

Import these files into Postman to configure and test the API endpoints.

## 🌐 Deployment

The application uses:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon PostgreSQL

Production environment variables are configured separately for the frontend and backend hosting environments.

See `DEPLOYMENT.md` for deployment instructions and configuration details.

### Live Application

- **Frontend:** Add verified production frontend URL.
- **Backend:** Add verified production backend URL.

## 📸 Application Screenshots

Add screenshots demonstrating the following features:

1. Home page and book catalogue.
2. Book details.
3. Patron reading list.
4. Borrowing request workflow.
5. Library space booking.
6. Librarian dashboard.
7. Booking management.

## 🔒 Security

- Passwords are hashed using bcrypt.
- JWT provides authentication.
- Role-based authorization protects restricted operations.
- DTO validation checks incoming data.
- Environment variables protect sensitive configuration.
- Database access is managed through Prisma ORM.

## 👩‍💻 Author

**Mahli**

GitHub: https://github.com/mahli886

---

Built as an individual full-stack software engineering capstone project.

**Technology:** React, NestJS, Prisma, PostgreSQL.