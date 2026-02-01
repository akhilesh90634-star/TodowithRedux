export const addTodo = (text, dueTime) => ({
  type: "ADD_TODO",
  payload: { text, dueTime },
});

export const toggleTodo = (id) => ({
  type: "TOGGLE_TODO",
  payload: id,
});

export const editTodo = (id, text, dueTime) => ({
  type: "EDIT_TODO",
  payload: { id, text, dueTime },
});

export const deleteTodo = (id) => ({
  type: "DELETE_TODO",
  payload: id,
});
