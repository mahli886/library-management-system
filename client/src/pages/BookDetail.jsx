import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { readingList, addBook, removeBook } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => String(item.id) === String(book?.id)
  );

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Book not found.');
        }

        const data = await response.json();
        setBook(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load book details.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!book) {
    return <p>Book not found.</p>;
  }

  return (
    <div className="book-detail">
      <Link to="/">← Back to Library</Link>

      <h1>{book.title}</h1>

      <p><strong>Author:</strong> {book.author}</p>

      <p><strong>ISBN:</strong> {book.isbn}</p>

      <p>
        <strong>Genre:</strong>{' '}
        {book.genre?.name || 'Uncategorized'}
      </p>

      <p>
        <strong>Published Year:</strong>{' '}
        {book.publishedYear || 'Not specified'}
      </p>

      <p>
        <strong>Availability:</strong>{' '}
        {book.available ? 'Available' : 'Not Available'}
      </p>

      <p>
        <strong>Total Copies:</strong>{' '}
        {book.totalCopies}
      </p>

      <button
        type="button"
        onClick={() =>
          isInReadingList
            ? removeBook(book.id)
            : addBook(book)
        }
      >
        {isInReadingList
          ? 'Remove from Reading List'
          : 'Add to Reading List'}
      </button>
    </div>
  );
}

export default BookDetail;