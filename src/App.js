import React, { useState, useEffect } from "react";
import MovieList from "./components/MovieList";
import "./App.css";

function App() {
  const API_KEY = "993dc2c24a9cd07274beb4b004cbe7cf";

  const [movies, setMovies] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("popular");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const fetchMovies = (category) => {
    let url = "";
    switch (category) {
      case "popular":
        url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
        break;
      case "trending":
        url = `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`;
        break;
      case "tv":
        url = `https://api.themoviedb.org/3/trending/tv/week?api_key=${API_KEY}`;
        break;
      case "top":
        url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&page=1`;
        break;
      default:
        url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => setMovies(data.results || []));
  };

  useEffect(() => {
    fetchMovies(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (searchTerm.trim() !== "") {
      fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
          searchTerm
        )}`
      )
        .then((res) => res.json())
        .then((data) => setSearchResults(data.results || []));
    } else {
      setSearchResults([]);
    }
  }, [searchTerm]);

  return (
    <div className="app-container">
  {/* Header / Navbar */}
<header className="navbar">
  <h1 className="logo">🎬 Movie Explorer</h1>
  <input
    className="search-input"
    type="text"
    placeholder="Search movies..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</header>


      {/* Category Buttons */}
      {!searchTerm && (
        <div className="category-buttons">
          <button onClick={() => setSelectedCategory("popular")}>
            🎥 Popular Movies
          </button>
          <button onClick={() => setSelectedCategory("trending")}>
            🔥 Trending Movies
          </button>
          <button onClick={() => setSelectedCategory("tv")}>
            📺 Trending TV Shows
          </button>
          <button onClick={() => setSelectedCategory("top")}>
            🏆 Top 100 Movies
          </button>
        </div>
      )}

      {/* Search Results */}
      {searchTerm && (
        <>
          <h2 className="section-title">
            Search Results for "{searchTerm}"
          </h2>
          <MovieList movies={searchResults} onSelectMovie={setSelectedMovie} />
        </>
      )}

      {/* Movies by Category */}
      {!searchTerm && (
        <>
          <h2 className="section-title">
            {selectedCategory === "popular" && "🎥 Popular Movies"}
            {selectedCategory === "trending" && "🔥 Trending Movies"}
            {selectedCategory === "tv" && "📺 Trending TV Shows"}
            {selectedCategory === "top" && "🏆 Top 100 Movies"}
          </h2>
          <MovieList movies={movies} onSelectMovie={setSelectedMovie} />
        </>
      )}

      {/* Movie Details Section */}
      {selectedMovie && (
        <div className="movie-details fade-in">
          <button className="close-btn" onClick={() => setSelectedMovie(null)}>
            ✖ Close
          </button>
          <img
            src={`https://image.tmdb.org/t/p/w300${selectedMovie.poster_path}`}
            alt={selectedMovie.title || selectedMovie.name}
          />
          <div className="details-text">
            <h2>{selectedMovie.title || selectedMovie.name}</h2>
            <p>
              <strong>Release Date:</strong>{" "}
              {selectedMovie.release_date || selectedMovie.first_air_date}
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {selectedMovie.vote_average}
            </p>
            <p>{selectedMovie.overview}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
