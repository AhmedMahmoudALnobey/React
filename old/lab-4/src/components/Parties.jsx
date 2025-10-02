// src/components/Parties.jsx
import React, { useEffect, useState } from 'react';
import { fetchPopularMovies } from '../api/tmdb';
import './Parties.css';

export default function Parties() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchPopularMovies().then(data => {
      setMovies(data.results ? data.results.slice(0, 4) : []);
    });
  }, []);

  return (
    <section className="parties">
      <h2>Parties</h2>
      <div className="party-list">
        {movies.map(movie => (
          <div className="party-card" key={movie.id}>
            <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
            <div className="party-info">
              <h3>{movie.title}</h3>
              <span>{movie.genre_ids.join(', ')}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
