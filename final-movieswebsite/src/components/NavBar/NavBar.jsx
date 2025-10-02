import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaStar } from "react-icons/fa";

function NavBar() {
  const favourites = useSelector((state) => state.favourites);
  return (
    <nav className="w-full h-20 flex justify-between items-center px-6 md:px-24 shadow-lg fixed top-0 z-50 text-white bg-gradient-to-r from-gray-900/90 via-purple-900/90 to-black/90 backdrop-blur-md">
      <div className="logo text-3xl font-extrabold tracking-tight">
        Elnobey<span className="text-blue-500">Movies</span>
      </div>
      <ul className="flex gap-2 md:gap-4 items-center">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `p-3 md:p-4 rounded-full px-6 md:px-8 hover:bg-blue-500 hover:text-white duration-300 cursor-pointer font-semibold text-lg ${
              isActive ? "bg-blue-500 text-white" : "text-gray-200"
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to={"/movies"}
          className={({ isActive }) =>
            `p-3 md:p-4 rounded-full px-6 md:px-8 hover:bg-blue-500 hover:text-white duration-300 cursor-pointer font-semibold text-lg ${
              isActive ? "bg-blue-500 text-white" : "text-gray-200"
            }`
          }
        >
          Movies
        </NavLink>
        <NavLink
          to={"/favourites"}
          className={({ isActive }) =>
            `relative flex items-center gap-2 p-3 md:p-4 rounded-full px-6 md:px-8 hover:bg-blue-500 hover:text-white duration-300 cursor-pointer font-semibold text-lg ${
              isActive ? "bg-blue-500 text-white" : "text-gray-200"
            }`
          }
        >
          <FaStar className="text-yellow-400" />
          Favourites
          <span className="ml-2 bg-blue-500 text-white rounded-full px-2 py-0.5 text-xs font-bold">
            {favourites.length}
          </span>
        </NavLink>
      </ul>
    </nav>
  );
}

export default NavBar;
