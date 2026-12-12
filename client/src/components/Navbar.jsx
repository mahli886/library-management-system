import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Notify the reading list context that the account changed
    window.dispatchEvent(new Event('authChanged'));

    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        📚 My Library
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/book-space">Book a Space</Link>

        <Link to="/reading-list" className="reading-list-link">
          Reading List
          <span className="reading-list-count">
            {readingList.length}
          </span>
        </Link>

        {user ? (
          <>
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="logout-button">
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