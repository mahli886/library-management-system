import { useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

const API_URL = import.meta.env.VITE_API_URL;

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/genres`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load genres');
        }
        return response.json();
      })
      .then((data) => setGenres(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="catalog">
      <header className="catalog-header">
        <h1>My Library</h1>
        <p>Discover your next favourite book.</p>
      </header>

      <section className="catalog-controls">
        <SearchBar onSearch={setSearch} />

        <select
          value={genreId}
          onChange={(event) => setGenreId(event.target.value)}
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="title">Sort by Title</option>
          <option value="author">Sort by Author</option>
        </select>
      </section>

      <BookGrid
        search={search}
        genreId={genreId}
        sortBy={sortBy}
      />
    </div>
  );
}

export default HomePage;