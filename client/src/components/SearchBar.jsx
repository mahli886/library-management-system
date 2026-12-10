import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(input);
    }, 500);

    return () => clearTimeout(timer);
  }, [input, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search by book title or author..."
      value={input}
      onChange={(event) => setInput(event.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;