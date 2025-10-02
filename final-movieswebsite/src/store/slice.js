import {createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: [],
  reducers: {
    addFavourite: (state, action) => {
      if (!state.find((m) => m.id === action.payload.id)) {
        state.push(action.payload);
      }
    },
    removeFavourite: (state, action) => {
      return state.filter((m) => m.id !== action.payload);
    },
  },
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;