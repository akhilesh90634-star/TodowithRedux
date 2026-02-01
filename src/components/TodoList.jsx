import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  toggleTodo,
  deleteTodo,
  editTodo,
} from "./actions/todoActions";
import "./TodoList.css";

const TodoList = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editTime, setEditTime] = useState("");

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id}>
          {editingId === todo.id ? (
            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <input
                type="time"
                value={editTime}
                onChange={(e) => setEditTime(e.target.value)}
              />
              <button
                onClick={() => {
                  dispatch(editTodo(todo.id, editText, editTime));
                  setEditingId(null);
                }}
              >
                Save
              </button>
            </>
          ) : (
            <>
              <div>
                <span
                  className={todo.completed ? "completed" : ""}
                  onClick={() => dispatch(toggleTodo(todo.id))}
                >
                  {todo.text}
                </span>
                <small>⏰ {todo.dueTime}</small>
              </div>

              <div>
                <button
                  onClick={() => {
                    setEditingId(todo.id);
                    setEditText(todo.text);
                    setEditTime(todo.dueTime);
                  }}
                >
                  ✏️
                </button>
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  ❌
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;