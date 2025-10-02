import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/Todos/TodoSlice";

export const store = configureStore({
  reducer: {
    todosReducer,
  },
});
