import { useSelector, useDispatch } from "react-redux";
import { removeFavourite } from "../../store/slice";

function FavouritesPage() {
  const favourites = useSelector((state) => state.favourites);
  const dispatch = useDispatch();

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex flex-col items-center justify-center px-4 py-24">
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-2xl border-2 border-blue-400 mt-24">
        <h2 className="text-3xl font-bold text-blue-500 mb-6 flex items-center justify-between">
          Favourites <span className="bg-blue-500 text-white rounded-full px-3 py-1 text-base ml-2">{favourites.length}</span>
        </h2>
        {favourites.length === 0 ? (
          <div className="text-blue-300 text-center py-8">No favourites yet.</div>
        ) : (
          <ul className="space-y-4">
            {favourites.map((movie) => (
              <li key={movie.id} className="flex items-center gap-4 bg-white/10 rounded-xl p-2">
                <img src={`https://image.tmdb.org/t/p/w92/${movie.poster_path}`} alt={movie.title} className="w-12 h-16 object-cover rounded-lg border-2 border-blue-400" />
                <div className="flex-1">
                  <div className="text-white font-semibold truncate">{movie.title}</div>
                  <div className="text-blue-300 text-xs">{movie.release_date}</div>
                </div>
                <button
                  onClick={() => dispatch(removeFavourite(movie.id))}
                  className="text-red-500 hover:text-red-700 text-xl font-bold px-2"
                  title="Remove from favourites"
                >
                  &#10006;
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default FavouritesPage;
