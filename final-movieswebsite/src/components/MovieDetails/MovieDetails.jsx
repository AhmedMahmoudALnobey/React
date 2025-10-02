import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { RxResume } from "react-icons/rx";

function MovieDetails() {
  const [movie, setMovie] = useState({});
  const { id } = useParams();

  useEffect(() => {
    async function getMovie(id) {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=caa24b3f010920fc95de47d8aeb23ad3`
        );
        setMovie(res.data);
      } catch (error) {
        setMovie({});
      }
    }
    getMovie(id);
  }, [id]);

  if (!movie.id) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-black">
        <span className="text-white text-2xl">Loading...</span>
      </div>
    );
  }

  return (
    <div
      className="w-full min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-black px-4 py-12"
      style={{
        backgroundImage:
          movie.backdrop_path
            ? `linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 139, 0.4), rgba(128, 0, 128, 0.6)),url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`
            : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <img
        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        alt={movie.title}
        className="w-72 h-[420px] object-cover rounded-2xl shadow-2xl mb-8 md:mb-0 md:mr-12 border-4 border-blue-500"
      />
      <div className="max-w-xl bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 flex flex-col items-start">
        <h1 className="text-4xl md:text-5xl text-blue-500 font-extrabold mb-4 drop-shadow-lg">
          {movie.title}
        </h1>
        <p className="text-gray-200 text-lg md:text-xl mb-6 leading-relaxed">
          {movie.overview}
        </p>
        <div className="flex gap-3 flex-wrap mb-6">
          {movie.genres &&
            movie.genres.map((g) => (
              <span
                key={g.id}
                className="bg-blue-500/80 text-white px-4 py-2 rounded-full text-sm font-semibold shadow"
              >
                {g.name}
              </span>
            ))}
        </div>
        <div className="flex gap-6 items-center mb-4">
          <span className="text-white text-base font-bold">Release:</span>
          <span className="text-blue-400 text-base">
            {movie.release_date}
          </span>
        </div>
        <div className="flex gap-6 items-center mb-4">
          <span className="text-white text-base font-bold">Rating:</span>
          <span className="text-blue-400 text-base">
            {movie.vote_average}
          </span>
        </div>
        <button className="bg-gradient-to-r from-blue-500 to-pink-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform duration-300 flex items-center gap-2 mt-4">
          <RxResume className="text-2xl" /> Watch Trailer
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
