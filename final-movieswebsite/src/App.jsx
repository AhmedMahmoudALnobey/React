import "./App.css";
import NavBar from "./components/NavBar/NavBar.jsx";
import Home from "./components/Home/Home.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieContainer from "./components/MovieContainer/MovieContainer.jsx";
import MovieDetails from "./components/MovieDetails/MovieDetails.jsx";
import FavouritesPage from "./components/Favourites/FavouritesPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MovieContainer />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/favourites" element={<FavouritesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
