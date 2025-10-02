import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk("Todos/fetchTodos", async () => {
  const response = await fetch("https://dummyjson.com/todos");
  const data = await response.json();
  console.log(data);
  return data.todos;
});

const TodosSlice = createSlice({
  name: "todos",
  initialState: {
    todos: [],
    status: "none",
  },
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        completed: true,
        todo: action.payload,
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.todos = action.payload;
      console.log(state.todos);
    });
  },
});

export const { addTodo } = TodosSlice.actions;
export default TodosSlice.reducer;
