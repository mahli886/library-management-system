import { useEffect, useState } from 'react';
import './BookGenreManagementPage.css';

const API_URL = import.meta.env.VITE_API_URL;

function BookGenreManagementPage() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeModal, setActiveModal] = useState(null);
  const [search, setSearch] = useState('');

  const [editingBookId, setEditingBookId] = useState(null);
  const [editingGenreId, setEditingGenreId] = useState(null);

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const emptyBook = {
    title: '',
    author: '',
    isbn: '',
    totalCopies: 1,
    genreId: '',
    publishedYear: '',
  };

  const emptyGenre = {
    name: '',
    description: '',
  };

  const [bookForm, setBookForm] = useState(emptyBook);
  const [genreForm, setGenreForm] = useState(emptyGenre);

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  const loadData = async () => {
    try {
      const [booksResponse, genresResponse] = await Promise.all([
        fetch(`${API_URL}/books?limit=100`, { headers }),
        fetch(`${API_URL}/genres`, { headers }),
      ]);

      if (!booksResponse.ok || !genresResponse.ok) {
        throw new Error('Unable to load library information.');
      }

      const booksResult = await booksResponse.json();
      const genresResult = await genresResponse.json();

      setBooks(booksResult.data || booksResult);
      setGenres(genresResult);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredBooks = books.filter((book) => {
    const searchText = search.toLowerCase();

    return (
      book.title?.toLowerCase().includes(searchText) ||
      book.author?.toLowerCase().includes(searchText) ||
      book.isbn?.toLowerCase().includes(searchText) ||
      book.genre?.name?.toLowerCase().includes(searchText)
    );
  });

  const closeModal = () => {
    setActiveModal(null);
    setEditingBookId(null);
    setEditingGenreId(null);
    setBookForm(emptyBook);
    setGenreForm(emptyGenre);
    setError('');
  };

  // BOOK MANAGEMENT

  const handleBookChange = (event) => {
    const { name, value } = event.target;

    setBookForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleBookSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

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

    try {
      const response = await fetch(
        editingBookId
          ? `${API_URL}/books/${editingBookId}`
          : `${API_URL}/books`,
        {
          method: editingBookId ? 'PATCH' : 'POST',
          headers,
          body: JSON.stringify(payload),
        },
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save book.');
      }

      setMessage(
        editingBookId
          ? 'Book updated successfully.'
          : 'Book added successfully.',
      );

      setBookForm(emptyBook);
      setEditingBookId(null);

      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const editBook = (book) => {
    setBookForm({
      title: book.title || '',
      author: book.author || '',
      isbn: book.isbn || '',
      totalCopies: book.totalCopies ?? 1,
      genreId: book.genreId || book.genre?.id || '',
      publishedYear: book.publishedYear ?? '',
    });

    setEditingBookId(book.id);
    setError('');
  };

  const deleteBook = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) {
      return;
    }

    setError('');

    try {
      const response = await fetch(`${API_URL}/books/${id}`, {
        method: 'DELETE',
        headers,
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete book.');
      }

      setMessage('Book deleted successfully.');
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  // GENRE MANAGEMENT

  const handleGenreChange = (event) => {
    const { name, value } = event.target;

    setGenreForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleGenreSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const payload = {
      name: genreForm.name.trim(),
      description: genreForm.description.trim(),
    };

    try {
      const response = await fetch(
        editingGenreId
          ? `${API_URL}/genres/${editingGenreId}`
          : `${API_URL}/genres`,
        {
          method: editingGenreId ? 'PATCH' : 'POST',
          headers,
          body: JSON.stringify(payload),
        },
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save genre.');
      }

      setMessage(
        editingGenreId
          ? 'Genre updated successfully.'
          : 'Genre added successfully.',
      );

      setGenreForm(emptyGenre);
      setEditingGenreId(null);

      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const editGenre = (genre) => {
    setGenreForm({
      name: genre.name || '',
      description: genre.description || '',
    });

    setEditingGenreId(genre.id);
    setError('');
  };

  const deleteGenre = async (id) => {
    if (!window.confirm('Are you sure you want to delete this genre?')) {
      return;
    }

    setError('');

    try {
      const response = await fetch(`${API_URL}/genres/${id}`, {
        method: 'DELETE',
        headers,
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete genre.');
      }

      setMessage('Genre deleted successfully.');
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="catalogue-loading">Loading catalogue...</div>;
  }

  return (
    <main className="catalogue-page">

      {/* PAGE HEADER */}

      <header className="catalogue-header">
        <div>
          <span className="catalogue-label">LIBRARY COLLECTION</span>
          <h1>Book Catalogue</h1>
          <p>Explore and manage your library collection.</p>
        </div>

        <div className="catalogue-total">
          <span>Total Books</span>
          <strong>{books.length}</strong>
        </div>
      </header>

      {/* MANAGEMENT BUTTONS */}

      <section className="catalogue-toolbar">

        <div className="catalogue-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search by title, author, ISBN or genre..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="catalogue-buttons">
          <button
            className="catalogue-manage-books"
            onClick={() => {
              setActiveModal('books');
              setMessage('');
              setError('');
            }}
          >
            + Manage Books
          </button>

          <button
            className="catalogue-manage-genres"
            onClick={() => {
              setActiveModal('genres');
              setMessage('');
              setError('');
            }}
          >
            + Manage Genres
          </button>
        </div>

      </section>

      {/* NOTIFICATIONS */}

      {error && (
        <div className="catalogue-error" role="alert">
          {error}
        </div>
      )}

      {message && (
        <div className="catalogue-success" role="status">
          {message}
        </div>
      )}

      {/* BOOK LIST */}

      <section className="catalogue-list">

        <div className="catalogue-list-header">
          <div>
            <h2>All Books</h2>
            <p>{filteredBooks.length} books found</p>
          </div>
        </div>

        <div className="catalogue-table-wrapper">
          <table className="catalogue-table">
            <thead>
              <tr>
                <th>BOOK TITLE</th>
                <th>AUTHOR</th>
                <th>ISBN</th>
                <th>GENRE</th>
                <th>COPIES</th>
              </tr>
            </thead>

            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book.id}>
                  <td>
                    <div className="catalogue-book-title">
                      <span className="catalogue-book-icon">📖</span>
                      <strong>{book.title}</strong>
                    </div>
                  </td>

                  <td>{book.author}</td>
                  <td>{book.isbn}</td>

                  <td>
                    <span className="catalogue-genre-badge">
                      {book.genre?.name || 'Unassigned'}
                    </span>
                  </td>

                  <td>{book.totalCopies}</td>
                </tr>
              ))}

              {filteredBooks.length === 0 && (
                <tr>
                  <td colSpan="5" className="catalogue-empty">
                    No books found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </section>

      {/* MANAGE BOOKS MODAL */}

      {activeModal === 'books' && (
        <div className="catalogue-overlay" onClick={closeModal}>
          <div
            className="catalogue-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="catalogue-modal-header">
              <div>
                <span className="catalogue-label">CATALOGUE SETTINGS</span>
                <h2>Manage Books</h2>
                <p>Add, edit or remove books from your library.</p>
              </div>

              <button className="catalogue-close" onClick={closeModal}>
                ×
              </button>
            </div>

            {error && (
              <div className="catalogue-error">{error}</div>
            )}

            <form className="catalogue-modal-form" onSubmit={handleBookSubmit}>
              <h3>{editingBookId ? 'Edit Book' : 'Add New Book'}</h3>

              <label>
                Book Title
                <input
                  name="title"
                  value={bookForm.title}
                  onChange={handleBookChange}
                  placeholder="Enter book title"
                  required
                />
              </label>

              <label>
                Author
                <input
                  name="author"
                  value={bookForm.author}
                  onChange={handleBookChange}
                  placeholder="Enter author"
                  required
                />
              </label>

              <label>
                ISBN
                <input
                  name="isbn"
                  value={bookForm.isbn}
                  onChange={handleBookChange}
                  placeholder="Enter ISBN"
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
                  <option value="">Select genre</option>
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
                  placeholder="Published year"
                />
              </label>

              <div className="catalogue-modal-actions">
                <button type="submit" className="catalogue-save">
                  {editingBookId ? 'Save Changes' : 'Add Book'}
                </button>

                {editingBookId && (
                  <button
                    type="button"
                    className="catalogue-cancel"
                    onClick={() => {
                      setBookForm(emptyBook);
                      setEditingBookId(null);
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div className="catalogue-existing">
              <h3>Existing Books ({books.length})</h3>

              {books.map((book) => (
                <div className="catalogue-existing-item" key={book.id}>
                  <div>
                    <strong>{book.title}</strong>
                    <span>{book.author}</span>
                  </div>

                  <div className="catalogue-existing-actions">
                    <button onClick={() => editBook(book)}>
                      Edit
                    </button>

                    <button
                      className="catalogue-remove"
                      onClick={() => deleteBook(book.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MANAGE GENRES MODAL */}

      {activeModal === 'genres' && (
        <div className="catalogue-overlay" onClick={closeModal}>
          <div
            className="catalogue-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="catalogue-modal-header">
              <div>
                <span className="catalogue-label">COLLECTION SETTINGS</span>
                <h2>Manage Genres</h2>
                <p>Create and organize your book categories.</p>
              </div>

              <button className="catalogue-close" onClick={closeModal}>
                ×
              </button>
            </div>

            {error && (
              <div className="catalogue-error">{error}</div>
            )}

            <form className="catalogue-modal-form" onSubmit={handleGenreSubmit}>
              <h3>{editingGenreId ? 'Edit Genre' : 'Add New Genre'}</h3>

              <label>
                Genre Name
                <input
                  name="name"
                  maxLength="100"
                  value={genreForm.name}
                  onChange={handleGenreChange}
                  placeholder="Enter genre name"
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={genreForm.description}
                  onChange={handleGenreChange}
                  placeholder="Describe this genre"
                />
              </label>

              <div className="catalogue-modal-actions">
                <button type="submit" className="catalogue-save">
                  {editingGenreId ? 'Save Changes' : 'Add Genre'}
                </button>

                {editingGenreId && (
                  <button
                    type="button"
                    className="catalogue-cancel"
                    onClick={() => {
                      setGenreForm(emptyGenre);
                      setEditingGenreId(null);
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div className="catalogue-existing">
              <h3>Existing Genres ({genres.length})</h3>

              {genres.map((genre) => (
                <div className="catalogue-existing-item" key={genre.id}>
                  <div>
                    <strong>{genre.name}</strong>
                    <span>{genre.description || 'No description'}</span>
                  </div>

                  <div className="catalogue-existing-actions">
                    <button onClick={() => editGenre(genre)}>
                      Edit
                    </button>

                    <button
                      className="catalogue-remove"
                      onClick={() => deleteGenre(genre.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </main>
  );
}

export default BookGenreManagementPage;