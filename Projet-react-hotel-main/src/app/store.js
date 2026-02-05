import { configureStore } from "@reduxjs/toolkit";
import logementsReducer from "../features/logements/logementsSlice";
// فالمستقبل تقدر تزيد authReducer, userReducer...

export const store = configureStore({
  reducer: {
    logements: logementsReducer,
  },
});
