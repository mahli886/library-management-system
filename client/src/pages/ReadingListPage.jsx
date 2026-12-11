import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>My Reading List</h1>
        <p>Your favourite books, all in one place.</p>
      </div>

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

            <button onClick={clearList} className="clear-list-button">
              Clear Reading List
            </button>
          </div>

          <div className="book-grid">
            {readingList.map((book) => (
              <div className="book-card" key={book.id}>
                <div className="book-cover">
                  <span>📖</span>
                </div>

                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p>By {book.author}</p>
                  <p>Genre: {book.genre?.name || 'Uncategorized'}</p>

                  <Link
                    to={`/books/${book.id}`}
                    className="details-button"
                  >
                    View Details
                  </Link>

                  <button
                    onClick={() => removeBook(book.id)}
                    className="remove-book-button"
                  >
                    Remove Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ReadingListPage;