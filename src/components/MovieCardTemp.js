import React from "react";

function MovieCard({ movie }) {
  const IMG_PATH = "https://image.tmdb.org/t/p/w500";
  return (
    <div className="card h-100 bg-dark text-white">
      <img
        src={movie.poster_path ? IMG_PATH + movie.poster_path : "https://via.placeholder.com/500x750"}
        className="card-img-top"
        alt={movie.title || movie.name}
      />
      <div className="card-body">
        <h5 className="card-title">{movie.title || movie.name}</h5>
        <p className="card-text">Rating: {movie.vote_average}</p>
      </div>
    </div>
  );
}

export default MovieCard;
