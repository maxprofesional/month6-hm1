import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos, addTodo } from "./TodoSlice";

export const TodosList = () => {
  const dispatch = useDispatch();
  const { todos, status } = useSelector((state) => state.todosReducer);

  const [input, setInput] = useState("");

  useEffect(() => {
    if (status === "none") dispatch(fetchTodos());
  }, [status, dispatch]);

  const addNewTodo = () => {
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput("");
    }
  };

  return (
    <>
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addNewTodo}>Добавить</button>
      </div>
      <ol>
        {todos.map((todo) => (
          <li style={{ color: todo.completed ? "green" : "red" }} key={todo.id}>
            {todo.todo}
          </li>
        ))}
      </ol>
    </>
  );
};
