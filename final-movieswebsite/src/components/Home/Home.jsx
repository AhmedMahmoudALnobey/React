import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=caa24b3f010920fc95de47d8aeb23ad3&language=en-US&page=1`
        );
        const data = await res.json();
        setMovies(data.results.slice(0, 5));
      } catch (err) {
        setMovies([]);
      }
    }
    fetchMovies();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex flex-col items-center justify-center px-4 py-12">
      {/* Hero Section */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
        <div className="flex-1 flex flex-col items-start justify-center">
          <p className="text-gray-200 text-lg md:text-2xl mb-8 max-w-xl">
            Discover trending movies, explore details, and enjoy a cinematic
            experience. Dive into the world of film with the latest releases and
            timeless classics.
          </p>
          <div className="flex gap-4">
            <a
              href="#featured"
              className="bg-gradient-to-r from-blue-500 to-pink-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Explore Now
            </a>
            <Link
              to="/movies"
              className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Go to Movies
            </Link>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <img
            src={
              movies[0]?.backdrop_path
                ? `https://image.tmdb.org/t/p/original/${movies[0].backdrop_path}`
                : "/vite.svg"
            }
            alt="Featured Movie"
            className="rounded-3xl shadow-2xl w-full max-w-lg object-cover border-4 border-blue-500"
          />
        </div>
      </div>
      {/* Featured Movies Section */}
      <div id="featured" className="w-full max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-400 mb-8 text-center">
          Now Playing
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-white/10 rounded-xl shadow-lg overflow-hidden flex flex-col items-center hover:scale-105 transition-transform duration-300"
            >
              <img
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 w-full flex flex-col items-center">
                <h3 className="text-lg font-bold text-white mb-2 text-center truncate w-full">
                  {movie.title}
                </h3>
                <span className="text-blue-400 text-sm mb-1">
                  {movie.release_date}
                </span>
                <span className="text-yellow-400 text-base font-semibold">
                  rate:  {movie.vote_average}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
