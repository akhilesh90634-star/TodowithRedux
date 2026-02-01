import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "./actions/todoActions";
import "./TodoInput.css";

const TodoInput = () => {
  const [text, setText] = useState("");
  const [dueTime, setDueTime] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text || !dueTime) return;
    dispatch(addTodo(text, dueTime));
    setText("");
    setDueTime("");
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="time"
        value={dueTime}
        onChange={(e) => setDueTime(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default TodoInput;
