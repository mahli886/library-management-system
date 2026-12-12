import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function LibrarianDashboard() {
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);

  const [loading, setLoading] = useState(true);
  const [managementLoading, setManagementLoading] = useState(true);

  const [error, setError] = useState('');
  const [managementError, setManagementError] = useState('');
  const [message, setMessage] = useState('');

  const [editingBook, setEditingBook] = useState(null);
  const [editingGenre, setEditingGenre] = useState(null);

  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    isbn: '',
    totalCopies: 1,
    genreId: '',
    publishedYear: '',
  });

  const [genreForm, setGenreForm] = useState({
    name: '',
    description: '',
  });

  const token = localStorage.getItem('token');

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const jsonHeaders = {
    ...headers,
    'Content-Type': 'application/json',
  };

  // Load borrowing requests and bookings
  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');

    try {
      const [requestsResponse, bookingsResponse] = await Promise.all([
        fetch(`${API_URL}/borrow-requests`, { headers }),
        fetch(`${API_URL}/bookings`, { headers }),
      ]);

      if (!requestsResponse.ok || !bookingsResponse.ok) {
        throw new Error('Unable to load dashboard information.');
      }

      const requestsData = await requestsResponse.json();
      const bookingsData = await bookingsResponse.json();

      setRequests(requestsData);
      setBookings(bookingsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load books and genres
  const fetchManagementData = async () => {
    setManagementLoading(true);
    setManagementError('');

    try {
      const [booksResponse, genresResponse] = await Promise.all([
        fetch(`${API_URL}/books?limit=100`),
        fetch(`${API_URL}/genres`),
      ]);

      if (!booksResponse.ok || !genresResponse.ok) {
        throw new Error('Unable to load books and genres.');
      }

      const booksData = await booksResponse.json();
      const genresData = await genresResponse.json();

      setBooks(booksData.data || []);
      setGenres(genresData);
    } catch (err) {
      setManagementError(err.message);
    } finally {
      setManagementLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchManagementData();
  }, []);

  // Update borrowing request status
  const updateRequest = async (id, status) => {
    setMessage('');
    setError('');

    try {
      const response = await fetch(`${API_URL}/borrow-requests/${id}`, {
        method: 'PATCH',
        headers: jsonHeaders,
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update request.');
      }

      setMessage(`Borrowing request successfully updated to ${status}.`);

      await fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  // Update booking status
  const updateBooking = async (id, status) => {
    setMessage('');
    setError('');

    try {
      const response = await fetch(`${API_URL}/bookings/${id}`, {
        method: 'PATCH',
        headers: jsonHeaders,
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update booking.');
      }

      setMessage(`Booking successfully updated to ${status}.`);

      await fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  // Handle book form changes
  const handleBookChange = (event) => {
    const { name, value } = event.target;

    setBookForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Reset book form
  const resetBookForm = () => {
    setBookForm({
      title: '',
      author: '',
      isbn: '',
      totalCopies: 1,
      genreId: '',
      publishedYear: '',
    });

    setEditingBook(null);
  };

  // Add or update book
  const saveBook = async (event) => {
    event.preventDefault();
    setMessage('');
    setManagementError('');

    try {
      const payload = {
        title: bookForm.title.trim(),
        author: bookForm.author.trim(),
        isbn: bookForm.isbn.trim(),
        totalCopies: Number(bookForm.totalCopies),
        genreId: Number(bookForm.genreId),
      };

      if (bookForm.publishedYear !== '') {
        payload.publishedYear = Number(bookForm.publishedYear);
      }

      const isEditing = Boolean(editingBook);

      const response = await fetch(
        isEditing
          ? `${API_URL}/books/${editingBook.id}`
          : `${API_URL}/books`,
        {
          method: isEditing ? 'PATCH' : 'POST',
          headers: jsonHeaders,
          body: JSON.stringify(payload),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to save book.',
        );
      }

      setMessage(
        isEditing
          ? 'Book successfully updated.'
          : 'Book successfully added.',
      );

      resetBookForm();
      await fetchManagementData();
    } catch (err) {
      setManagementError(
        Array.isArray(err.message)
          ? err.message.join(', ')
          : err.message,
      );
    }
  };

  // Start editing a book
  const startEditingBook = (book) => {
    setEditingBook(book);

    setBookForm({
      title: book.title || '',
      author: book.author || '',
      isbn: book.isbn || '',
      totalCopies: book.totalCopies ?? 1,
      genreId: String(book.genreId || book.genre?.id || ''),
      publishedYear: book.publishedYear ?? '',
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete book
  const deleteBook = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this book?',
    );

    if (!confirmed) return;

    setMessage('');
    setManagementError('');

    try {
      const response = await fetch(`${API_URL}/books/${id}`, {
        method: 'DELETE',
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete book.');
      }

      setMessage('Book successfully deleted.');

      await fetchManagementData();
    } catch (err) {
      setManagementError(err.message);
    }
  };

  // Handle genre form changes
  const handleGenreChange = (event) => {
    const { name, value } = event.target;

    setGenreForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Reset genre form
  const resetGenreForm = () => {
    setGenreForm({
      name: '',
      description: '',
    });

    setEditingGenre(null);
  };

  // Add or update genre
  const saveGenre = async (event) => {
    event.preventDefault();
    setMessage('');
    setManagementError('');

    try {
      const payload = {
        name: genreForm.name.trim(),
        description: genreForm.description.trim(),
      };

      const isEditing = Boolean(editingGenre);

      const response = await fetch(
        isEditing
          ? `${API_URL}/genres/${editingGenre.id}`
          : `${API_URL}/genres`,
        {
          method: isEditing ? 'PATCH' : 'POST',
          headers: jsonHeaders,
          body: JSON.stringify(payload),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to save genre.',
        );
      }

      setMessage(
        isEditing
          ? 'Genre successfully updated.'
          : 'Genre successfully added.',
      );

      resetGenreForm();
      await fetchManagementData();
    } catch (err) {
      setManagementError(err.message);
    }
  };

  // Start editing a genre
  const startEditingGenre = (genre) => {
    setEditingGenre(genre);

    setGenreForm({
      name: genre.name || '',
      description: genre.description || '',
    });
  };

  // Delete genre
  const deleteGenre = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this genre?',
    );

    if (!confirmed) return;

    setMessage('');
    setManagementError('');

    try {
      const response = await fetch(`${API_URL}/genres/${id}`, {
        method: 'DELETE',
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to delete genre.',
        );
      }

      setMessage('Genre successfully deleted.');

      await fetchManagementData();
    } catch (err) {
      setManagementError(err.message);
    }
  };

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>Librarian Dashboard</h1>
        <p>
          Manage books, genres, borrowing requests, and library bookings.
        </p>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
      {managementError && (
        <p className="error-message">{managementError}</p>
      )}

      {/* BOOK MANAGEMENT */}
      <section>
        <h2>Book Management</h2>

        <h3>{editingBook ? 'Edit Book' : 'Add New Book'}</h3>

        <form onSubmit={saveBook} className="management-form">
          <label>
            Book Title
            <input
              type="text"
              name="title"
              value={bookForm.title}
              onChange={handleBookChange}
              required
            />
          </label>

          <label>
            Author
            <input
              type="text"
              name="author"
              value={bookForm.author}
              onChange={handleBookChange}
              required
            />
          </label>

          <label>
            ISBN
            <input
              type="text"
              name="isbn"
              value={bookForm.isbn}
              onChange={handleBookChange}
              required
            />
          </label>

          <label>
            Total Copies
            <input
              type="number"
              name="totalCopies"
              min="0"
              value={bookForm.totalCopies}
              onChange={handleBookChange}
              required
            />
          </label>

          <label>
            Genre
            <select
              name="genreId"
              value={bookForm.genreId}
              onChange={handleBookChange}
              required
            >
              <option value="">Select a genre</option>

              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Published Year (Optional)
            <input
              type="number"
              name="publishedYear"
              min="0"
              value={bookForm.publishedYear}
              onChange={handleBookChange}
            />
          </label>

          <button type="submit">
            {editingBook ? 'Update Book' : 'Add Book'}
          </button>

          {editingBook && (
            <button type="button" onClick={resetBookForm}>
              Cancel Editing
            </button>
          )}
        </form>

        <h3>Books ({books.length})</h3>

        {managementLoading ? (
          <p>Loading books...</p>
        ) : books.length === 0 ? (
          <p>No books found.</p>
        ) : (
          <div className="book-grid">
            {books.map((book) => (
              <div className="book-card" key={book.id}>
                <div className="book-info">
                  <h3>{book.title}</h3>

                  <p>Author: {book.author}</p>
                  <p>ISBN: {book.isbn}</p>
                  <p>Total Copies: {book.totalCopies}</p>
                  <p>Genre: {book.genre?.name || 'Unknown'}</p>

                  {book.publishedYear && (
                    <p>Published: {book.publishedYear}</p>
                  )}

                  <button
                    type="button"
                    onClick={() => startEditingBook(book)}
                  >
                    Edit Book
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteBook(book.id)}
                  >
                    Delete Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* GENRE MANAGEMENT */}
      <section>
        <h2>Genre Management</h2>

        <h3>{editingGenre ? 'Edit Genre' : 'Add New Genre'}</h3>

        <form onSubmit={saveGenre} className="management-form">
          <label>
            Genre Name
            <input
              type="text"
              name="name"
              value={genreForm.name}
              onChange={handleGenreChange}
              maxLength="100"
              required
            />
          </label>

          <label>
            Description (Optional)
            <textarea
              name="description"
              value={genreForm.description}
              onChange={handleGenreChange}
            />
          </label>

          <button type="submit">
            {editingGenre ? 'Update Genre' : 'Add Genre'}
          </button>

          {editingGenre && (
            <button type="button" onClick={resetGenreForm}>
              Cancel Editing
            </button>
          )}
        </form>

        <h3>Genres ({genres.length})</h3>

        {managementLoading ? (
          <p>Loading genres...</p>
        ) : genres.length === 0 ? (
          <p>No genres found.</p>
        ) : (
          <div className="book-grid">
            {genres.map((genre) => (
              <div className="book-card" key={genre.id}>
                <div className="book-info">
                  <h3>{genre.name}</h3>

                  <p>
                    {genre.description || 'No description available.'}
                  </p>

                  <button
                    type="button"
                    onClick={() => startEditingGenre(genre)}
                  >
                    Edit Genre
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteGenre(genre.id)}
                  >
                    Delete Genre
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* BORROWING REQUESTS */}
      <section>
        <h2>Borrowing Requests ({requests.length})</h2>

        {loading ? (
          <p>Loading dashboard...</p>
        ) : requests.length === 0 ? (
          <p>No borrowing requests found.</p>
        ) : (
          <div className="book-grid">
            {requests.map((request) => (
              <div className="book-card" key={request.id}>
                <div className="book-info">
                  <h3>{request.book?.title}</h3>

                  <p>Patron: {request.user?.name}</p>
                  <p>Email: {request.user?.email}</p>

                  <p>
                    Status: <strong>{request.status}</strong>
                  </p>

                  <p>
                    Due Date:{' '}
                    {new Date(request.dueDate).toLocaleDateString()}
                  </p>

                  <p>Fine: {request.fineAmount}</p>

                  {request.status === 'PENDING' && (
                    <>
                      <button
                        onClick={() =>
                          updateRequest(request.id, 'APPROVED')
                        }
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateRequest(request.id, 'REJECTED')
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {request.status === 'APPROVED' && (
                    <button
                      onClick={() =>
                        updateRequest(request.id, 'BORROWED')
                      }
                    >
                      Mark as Borrowed
                    </button>
                  )}

                  {request.status === 'BORROWED' && (
                    <button
                      onClick={() =>
                        updateRequest(request.id, 'RETURNED')
                      }
                    >
                      Mark as Returned
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SPACE BOOKINGS */}
      <section>
        <h2>Space Bookings ({bookings.length})</h2>

        {loading ? (
          <p>Loading dashboard...</p>
        ) : bookings.length === 0 ? (
          <p>No space bookings found.</p>
        ) : (
          <div className="book-grid">
            {bookings.map((booking) => (
              <div className="book-card" key={booking.id}>
                <div className="book-info">
                  <h3>{booking.space?.name}</h3>

                  <p>Patron: {booking.user?.name}</p>

                  <p>
                    Start:{' '}
                    {new Date(booking.startTime).toLocaleString()}
                  </p>

                  <p>
                    End:{' '}
                    {new Date(booking.endTime).toLocaleString()}
                  </p>

                  <p>
                    Status: <strong>{booking.status}</strong>
                  </p>

                  {booking.status === 'PENDING' && (
                    <>
                      <button
                        onClick={() =>
                          updateBooking(booking.id, 'CONFIRMED')
                        }
                      >
                        Confirm Booking
                      </button>

                      <button
                        onClick={() =>
                          updateBooking(booking.id, 'CANCELLED')
                        }
                      >
                        Cancel Booking
                      </button>
                    </>
                  )}

                  {booking.status === 'CONFIRMED' && (
                    <button
                      onClick={() =>
                        updateBooking(booking.id, 'CANCELLED')
                      }
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default LibrarianDashboard;