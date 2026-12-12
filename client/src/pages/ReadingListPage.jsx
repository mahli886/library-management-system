import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  const [loadingBookId, setLoadingBookId] = useState(null);
  const [requestStatuses, setRequestStatuses] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Load the logged-in patron's borrowing requests
  useEffect(() => {
    const fetchMyRequests = async () => {
      const token = localStorage.getItem('token');

      if (!token) return;

      try {
        const response = await fetch(
          'http://localhost:3000/borrow-requests/my-requests',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error('Could not load your borrowing requests.');
        }

        const requests = await response.json();

        const statuses = {};

        requests.forEach((request) => {
          if (
            ['PENDING', 'APPROVED', 'BORROWED'].includes(request.status)
          ) {
            statuses[request.bookId] = request.status;
          }
        });

        setRequestStatuses(statuses);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchMyRequests();
  }, []);

  // Submit a borrowing request
  const requestBorrow = async (bookId) => {
    setLoadingBookId(bookId);
    setMessage('');
    setError('');

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Please log in before requesting a book.');
        return;
      }

      const response = await fetch(
        'http://localhost:3000/borrow-requests',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ bookId }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to submit borrowing request.',
        );
      }

      setRequestStatuses((previous) => ({
        ...previous,
        [bookId]: 'PENDING',
      }));

      const book = readingList.find((item) => item.id === bookId);

      setMessage(
        `Your borrowing request for "${book?.title}" has been submitted successfully. Please wait for librarian approval.`,
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingBookId(null);
    }
  };

  // Display the correct button label
  const getButtonLabel = (status) => {
    switch (status) {
      case 'PENDING':
        return 'Request Pending';
      case 'APPROVED':
        return 'Request Approved';
      case 'BORROWED':
        return 'Currently Borrowed';
      default:
        return 'Request to Borrow';
    }
  };

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>My Reading List</h1>
        <p>Your favourite books, all in one place.</p>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      {readingList.length === 0 ? (
        <div className="empty-reading-list">
          <h2>Your reading list is empty.</h2>
          <p>Explore our library and add books you want to read.</p>

          <Link to="/" className="details-button">
            Explore Books
          </Link>
        </div>
      ) : (
        <>
          <div className="reading-list-heading">
            <h2>{readingList.length} Saved Books</h2>

            <button
              onClick={clearList}
              className="clear-list-button"
            >
              Clear Reading List
            </button>
          </div>

          <div className="book-grid">
            {readingList.map((book) => {
              const status = requestStatuses[book.id];

              return (
                <div className="book-card" key={book.id}>
                  <div className="book-cover">
                    <span>📖</span>
                  </div>

                  <div className="book-info">
                    <h3>{book.title}</h3>
                    <p>By {book.author}</p>
                    <p>
                      Genre: {book.genre?.name || 'Uncategorized'}
                    </p>

                    <Link
                      to={`/books/${book.id}`}
                      className="details-button"
                    >
                      View Details
                    </Link>

                    <button
                      onClick={() => requestBorrow(book.id)}
                      className="details-button"
                      disabled={
                        loadingBookId === book.id || Boolean(status)
                      }
                    >
                      {loadingBookId === book.id
                        ? 'Submitting...'
                        : getButtonLabel(status)}
                    </button>

                    <button
                      onClick={() => removeBook(book.id)}
                      className="remove-book-button"
                    >
                      Remove Book
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default ReadingListPage;