import { configureStore } from '@reduxjs/toolkit';
import favouritesReducer from './slice';
import moviesReducer from './moviesSlice';

const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
    movies: moviesReducer,
  },
});

export default store;
