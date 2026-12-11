import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();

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

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;