import { Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import ReadingListPage from './pages/ReadingListPage';

import BorrowRequestsPage from './pages/BorrowRequestsPage';
import BookGenreManagementPage from './pages/BookGenreManagementPage';
import SpaceBookingsPage from './pages/SpaceBookingsPage';

import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import { ReadingListProvider } from './context/ReadingListContext';

import './App.css';

function App() {
  return (
    <ReadingListProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/books/:id" element={<BookDetail />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route path="/reading-list" element={<ReadingListPage />} />

        <Route
          path="/book-space"
          element={
            <ProtectedRoute>
              <SpaceBookingPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/librarian"
          element={
            <ProtectedRoute requiredRole="LIBRARIAN">
              <Navigate to="/librarian/borrow-requests" replace />
            </ProtectedRoute>
          }
        />

        <Route
          path="/librarian/borrow-requests"
          element={
            <ProtectedRoute requiredRole="LIBRARIAN">
              <BorrowRequestsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/librarian/management"
          element={
            <ProtectedRoute requiredRole="LIBRARIAN">
              <BookGenreManagementPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/librarian/space-bookings"
          element={
            <ProtectedRoute requiredRole="LIBRARIAN">
              <SpaceBookingsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </ReadingListProvider>
  );
}

export default App;