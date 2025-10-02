import { useEffect, useState } from "react";
import Movie from "../Movie/Movie.jsx";
import api from "../../instance/api.js";
import NavBar from "../NavBar/NavBar.jsx";

function MovieContainer() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  async function getMovies(page) {
    setLoading(true);
    try {
      let res = await api.get(
        `movie/popular?api_key=caa24b3f010920fc95de47d8aeb23ad3&page=${page}`
      );
      setMovies(res.data?.results);
      setTotalPages(res.data?.total_pages || 1);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    getMovies(page);
  }, [page]);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <NavBar />
      <div className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex flex-col items-center justify-center px-4 md:px-20 py-24 mt-20">
        <div className="absolute inset-0 bg-blue-900/60 blur-sm z-0"></div>
        <h1 className="relative z-10 text-5xl md:text-6xl text-white font-extrabold w-full mb-16 tracking-tight text-center drop-shadow-xl">
          <span className="text-blue-500">Trending</span> Movies on ELnobey
        </h1>
        <div className="relative z-10 w-full flex justify-center mb-10">
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-6 py-3 rounded-full bg-white/20 text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg text-lg backdrop-blur-md"
          />
        </div>
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 w-full min-h-[300px]">
          {loading ? (
            <div className="col-span-full flex justify-center items-center py-20">
              <svg
                className="animate-spin h-12 w-12 text-blue-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            </div>
          ) : filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => (
              <Movie
                key={movie.id}
                name={movie.title}
                year={movie.release_date}
                id={movie.id}
                poster={movie.poster_path}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-blue-300 text-2xl font-bold py-20">
              No movies found.
            </div>
          )}
        </div>

        <div className="relative z-10 flex gap-4 mt-12">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-5 py-2 rounded-full bg-blue-500 text-white font-bold shadow hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-white font-bold text-lg flex items-center">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-5 py-2 rounded-full bg-blue-500 text-white font-bold shadow hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default MovieContainer;
