import { useState, useEffect } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./styles/App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/todos"
      );
      setTodos(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTodo = async () => {
    if (todo.trim() === "") return;

    try {
      await axios.post(
        "http://localhost:3000/todos",
        {
          text: todo,
          completed: false,
          isActive: true,
        }
      );

      fetchTodos();
      setTodo("");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(
        `http://localhost:3000/todos/${id}`
      );

      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleTodo = async (todoItem) => {
    try {
      await axios.patch(
        `http://localhost:3000/todos/${todoItem.id}`,
        {
          completed: !todoItem.completed,
        }
      );

      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleStatus = async (todoItem) => {
    try {
      await axios.patch(
        `http://localhost:3000/todos/${todoItem.id}`,
        {
          isActive: !todoItem.isActive,
        }
      );

      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <header className="header">
        <h2>🌿 Task Manager</h2>
      </header>

      <div className="container">
        <div className="todo-card">
          <h1>Styled Todo App</h1>

          <TodoForm
            todo={todo}
            setTodo={setTodo}
            addTodo={addTodo}
          />

          <TodoList
            todos={todos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            toggleStatus={toggleStatus}
          />

          {todos.length === 0 && (
            <p className="empty-message">
              No tasks available. Add your first task!
            </p>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>Designed by Bhavana ❤️</p>
      </footer>
    </>
  );
}

export default App;