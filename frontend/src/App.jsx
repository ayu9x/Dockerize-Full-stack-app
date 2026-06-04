import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await fetch(`${apiUrl}/todos`);
      if (res.ok) {
        const data = await res.json();
        setTodos(data);
      }
    } catch (err) {
      console.error('Failed to fetch todos', err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const res = await fetch(`${apiUrl}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: newTask })
      });
      if (res.ok) {
        const todo = await res.json();
        setTodos([...todos, todo]);
        setNewTask('');
      }
    } catch (err) {
      console.error('Failed to add todo', err);
    }
  };

  const toggleTodo = async (id, completed) => {
    try {
      const res = await fetch(`${apiUrl}/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed })
      });
      if (res.ok) {
        const updated = await res.json();
        setTodos(todos.map(t => t.id === id ? updated : t));
      }
    } catch (err) {
      console.error('Failed to toggle todo', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const res = await fetch(`${apiUrl}/todos/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setTodos(todos.filter(t => t.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete todo', err);
    }
  };

  return (
    <div className="app-container">
      <div className="glass-card">
        <header className="header">
          <h1>Orbit Tasks</h1>
          <p>Organize your universe, one task at a time.</p>
        </header>

        <form onSubmit={addTodo} className="input-group">
          <input
            type="text"
            className="task-input"
            placeholder="What needs to be done?"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit" className="add-btn">Add</button>
        </form>

        {loading ? (
          <div className="empty-state">Loading tasks...</div>
        ) : (
          <ul className="todo-list">
            {todos.length === 0 ? (
              <li className="empty-state">No tasks yet. Enjoy the quiet!</li>
            ) : (
              todos.map(todo => (
                <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  <div className="todo-content">
                    <input
                      type="checkbox"
                      className="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id, todo.completed)}
                    />
                    <span className="task-text">{todo.task}</span>
                  </div>
                  <button onClick={() => deleteTodo(todo.id)} className="delete-btn" aria-label="Delete">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
