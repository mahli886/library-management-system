import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => item.id === book.id
  );

  return (
    <div className="book-card">
      <div className="book-cover">
        <span>📖</span>
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>

        <p>By {book.author}</p>

        <p>
          Genre: {book.genre?.name || 'Uncategorized'}
        </p>

        <p>
          {book.available ? 'Available' : 'Not Available'}
        </p>

        <Link to={`/books/${book.id}`} className="details-button">
          View Details
        </Link>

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
    </div>
  );
}

export default BookCard;