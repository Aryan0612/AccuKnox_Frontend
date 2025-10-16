import React from 'react';

function SearchBar({ onSearch }) {
  return (
    <input
      className="search"
      placeholder="Search widgets..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default SearchBar;
