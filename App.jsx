// src/App.js
import React, { useState, useRef } from 'react';
import TodoItem from './TodoItem'; // 👈 Исправленный импорт
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  const addTodo = () => {
    const text = inputRef.current.value.trim();
    if (text) {
      setTodos(prev => [
        ...prev,
        { id: Date.now(), text, completed: false }
      ]);
      inputRef.current.value = '';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTodo();
  };

  return (
    <div className="app">
      <h1>Чеклист</h1>
      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          placeholder="Введите новое дело..."
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTodo}>Добавить</button>
      </div>
      <ul className="todo-list">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={(updatedTodo) =>
              setTodos(prev =>
                prev.map(t => (t.id === updatedTodo.id ? updatedTodo : t))
              )
            }
            onDelete={() =>
              setTodos(prev => prev.filter(t => t.id !== todo.id))
            }
          />
        ))}
      </ul>
    </div>
  );
}

export default App;