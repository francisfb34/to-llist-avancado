import React from "react";
import { useTodos } from "../context/TodoContext";

function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useTodos();

  return (
    <li className={todo.completed ? "completed" : "pending"}>
      <span onClick={() => toggleTodo(todo.id)}>
        {todo.text}
      </span>
      <button onClick={() => removeTodo(todo.id)}>Remover</button>
    </li>
  );
}

export default React.memo(TodoItem);
