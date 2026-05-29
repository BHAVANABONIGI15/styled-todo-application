import { useState } from "react";
import "../styles/TodoItem.css";

function TodoItem({
  todo,
  toggleTodo,
  deleteTodo,
  toggleStatus,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      <div className="left-section">
        <button
          className={
            todo.isActive
              ? "active-btn"
              : "inactive-btn"
          }
          onClick={() => toggleStatus(todo)}
        >
          {todo.isActive ? "Active" : "Deactivate"}
        </button>

        {isEditing ? (
          <input
            className="edit-input"
            value={editedText}
            onChange={(e) =>
              setEditedText(e.target.value)
            }
          />
        ) : (
          <span
            className={todo.completed ? "completed" : ""}
            onClick={() => toggleTodo(todo)}
          >
            {editedText}
          </span>
        )}
      </div>

      <div className="actions">
        {isEditing ? (
          <button
            className="save-btn"
            onClick={handleSave}
          >
            Save
          </button>
        ) : (
          <button
            className="edit-btn"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;