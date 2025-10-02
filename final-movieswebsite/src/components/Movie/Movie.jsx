import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { addFavourite, removeFavourite } from "../../store/slice";
import { FaRegStar, FaStar } from "react-icons/fa";

function Movie({ name, year, id, poster }) {
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites);
  const isFav = favourites.some((m) => m.id === id);

  const handleFav = () => {
    if (isFav) {
      dispatch(removeFavourite(id));
    } else {
      dispatch(
        addFavourite({
          id,
          title: name,
          release_date: year,
          poster_path: poster,
        })
      );
    }
  };

  return (
    <div className="group overflow-visible">
      <div className="relative rounded-3xl shadow-2xl bg-gradient-to-br from-blue-700 via-blue-900 to-slate-900 h-80 flex items-end justify-center overflow-visible">
        <img
          src={`https://image.tmdb.org/t/p/w500/${poster}`}
          alt="img"
          className="w-40 h-60 object-cover rounded-2xl shadow-lg border-4 border-blue-500 absolute -top-10 left-1/2 -translate-x-1/2 group-hover:scale-105 group-hover:shadow-blue-400 transition-all duration-300 z-10"
        />
        <div className="absolute inset-0 bg-black/30 rounded-3xl"></div>
      </div>
      <div className="pt-16 pb-6 px-4 flex flex-col items-center bg-white/10 rounded-3xl -mt-10 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-center w-full mb-1">
          <span className="text-white text-lg font-bold truncate text-center flex-1">
            {name}
          </span>
          <button
            onClick={handleFav}
            className="ml-2 bg-white/80 rounded-full p-1 shadow hover:scale-110 transition-transform"
            title={isFav ? "Remove from favourites" : "Add to favourites"}
          >
            {isFav ? (
              <FaStar className="text-yellow-400 text-lg" />
            ) : (
              <FaRegStar className="text-blue-400 text-lg" />
            )}
          </button>
        </div>
        <p className="mb-4 text-blue-400 text-md">{year}</p>
        <Link
          to={`${id}`}
          className="block w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold py-3 rounded-full shadow-md hover:bg-white hover:text-blue-600 hover:scale-105 transition-all duration-300 text-center mt-2"
        >
          Watch
        </Link>
      </div>
    </div>
  );
}

Movie.propTypes = {
  name: PropTypes.string.isRequired,
  year: PropTypes.string,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  poster: PropTypes.string,
};

export default Movie;
