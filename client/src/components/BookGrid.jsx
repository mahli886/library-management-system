import { useEffect, useState } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL;

function BookGrid({ search, genreId, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();

        if (genreId) params.set('genreId', genreId);
        if (search) params.set('search', search);

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Unable to load books. Please try again.');
        }

        const result = await response.json();

        const bookList = Array.isArray(result)
          ? result
          : result.data || result.books || [];

        setBooks(bookList);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [search, genreId]);

  const sortedBooks = [...books].sort((a, b) => {
    return (a[sortBy] || '').localeCompare(b[sortBy] || '');
  });

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (sortedBooks.length === 0) {
    return <p>No books found. Try another search.</p>;
  }

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;