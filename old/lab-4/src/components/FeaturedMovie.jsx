// src/components/FeaturedMovie.jsx
import React, { useEffect, useState } from 'react';
import { fetchTrendingMovies } from '../api/tmdb';
import './FeaturedMovie.css';

export default function FeaturedMovie() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetchTrendingMovies().then(data => {
      setMovie(data.results ? data.results[0] : null);
    });
  }, []);

  if (!movie) return <div className="featured-movie">Loading...</div>;

  return (
    <section className="featured-movie">
      <div className="info">
        <h1><span>The</span> <b>{movie.title}</b></h1>
        <div className="meta">
          <span>⭐ {movie.vote_average}</span>
          <span> | </span>
          <span>English</span>
        </div>
        <button className="watch-btn">Watch</button>
        <span className="friends">+5 friends are watching</span>
      </div>
      <div className="poster">
        <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} />
      </div>
    </section>
  );
}
