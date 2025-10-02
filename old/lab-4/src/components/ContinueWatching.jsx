// src/components/ContinueWatching.jsx
import React, { useEffect, useState } from 'react';
import { fetchPopularMovies } from '../api/tmdb';
import './ContinueWatching.css';

export default function ContinueWatching() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchPopularMovies().then(data => {
      setMovies(data.results ? data.results.slice(4, 8) : []);
    });
  }, []);

  return (
    <section className="continue-watching">
      <h2>Continue Watching</h2>
      <div className="cw-list">
        {movies.map(movie => (
          <div className="cw-card" key={movie.id}>
            <img src={`https://image.tmdb.org/t/p/w300${movie.backdrop_path}`} alt={movie.title} />
          </div>
        ))}
      </div>
    </section>
  );
}
