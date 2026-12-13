import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isLibrarian = user?.role === 'LIBRARIAN';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    window.dispatchEvent(new Event('authChanged'));

    navigate('/login');
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to="/" className="navbar-brand">
        📚 My Library
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        {user && isLibrarian ? (
          <>
            <Link to="/librarian/borrow-requests">Borrow Requests</Link>
            <Link to="/librarian/management">Book & Genre Management</Link>
            <Link to="/librarian/space-bookings">Space Bookings</Link>
          </>
        ) : (
          <>
            <Link to="/book-space">Book a Space</Link>

            <Link to="/reading-list" className="reading-list-link">
              Reading List
              <span
                className="reading-list-count"
                aria-label={`${readingList.length} books in reading list`}
              >
                {readingList.length}
              </span>
            </Link>
          </>
        )}

        {user ? (
          <>
            <span>Welcome, {user.name}</span>
            <button type="button" onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;