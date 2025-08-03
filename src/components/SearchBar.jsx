import React from 'react';
import '../Styling/SearchBar.css';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="banner-container">
      <img
        src="/banner.jpeg" 
        alt="banner"
        className="banner-img"
      />
      <div className="overlay" />
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search for food or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)} 
          className="search-input"
        />
      </div>
    </div>
  );
};

export default SearchBar;
