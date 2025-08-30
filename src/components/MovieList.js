import React from "react";
import MovieCard from "./MovieCardTemp";

function MovieList({ movies }) {
  if (!movies || movies.length === 0)
    return <p className="text-center mt-4">No movies found.</p>;

  return (
    <div className="container my-4">
      <div className="row g-3">
        {movies.map((movie) => (
          <div className="col-md-3" key={movie.id}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
