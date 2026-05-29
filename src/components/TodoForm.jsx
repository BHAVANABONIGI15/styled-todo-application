import "../styles/TodoForm.css";

function TodoForm({ todo, setTodo, addTodo }) {
  return (
    <div className="form-section">
      <input
        type="text"
        placeholder="Enter Todo"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>
    </div>
  );
}

export default TodoForm;