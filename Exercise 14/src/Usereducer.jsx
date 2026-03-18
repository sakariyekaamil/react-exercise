import React, { useReducer, useState } from "react";

const TodoApp = () => {

  const initialState = [];

  const reducer = (state, action) => {
    switch (action.type) {
      case "add":
        return [...state, action.payload];

      case "toggle":
        return state.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        );

      case "delete":
        return state.filter((todo) => todo.id !== action.payload);

      default:
        return state;
    }
  };

  const [todos, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text: text,
        completed: false,
      };

      dispatch({ type: "add", payload: newTodo });
      setText("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Todo App</h2>

      <input
        type="text"
        value={text}
        placeholder="Enter a new todo"
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => dispatch({ type: "toggle", payload: todo.id })}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
                marginRight: "10px",
              }}
            >
              {todo.text}
            </span>

            <button onClick={() => dispatch({ type: "delete", payload: todo.id })}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;