import { createSlice } from "@reduxjs/toolkit";
import logements from "../../data/logements";

const initialState = {
  list: logements, // Array of logements
};

export const logementsSlice = createSlice({
  name: "logements",
  initialState,
  reducers: {
    // Example: add logement
    addLogement: (state, action) => {
      state.list.push(action.payload);
    },

    // Example: remove logement by id
    removeLogement: (state, action) => {
      state.list = state.list.filter((l) => l.id !== action.payload);
    },

    // Example: update logement
    updateLogement: (state, action) => {
      const index = state.list.findIndex(
        (l) => l.id === action.payload.id
      );
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
  },
});

export const { addLogement, removeLogement, updateLogement } =
  logementsSlice.actions;

export default logementsSlice.reducer;
