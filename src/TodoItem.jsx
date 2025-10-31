import React, { useState } from 'react';

function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleToggle = () => {
    onUpdate({ ...todo, completed: !todo.completed });
  };

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onUpdate({ ...todo, text: editText.trim() });
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') handleSaveEdit();
    if (e.key === 'Escape') handleCancelEdit();
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
      />
      {isEditing ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleEditKeyDown}
            autoFocus
          />
          <button onClick={handleSaveEdit}>сохранить</button>
          <button onClick={handleCancelEdit}>отмена</button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              marginLeft: '8px',
            }}
          >
            {todo.text}
          </span>
          <button onClick={() => setIsEditing(true)}>изменить</button>
          <button onClick={onDelete}>удалить</button>
        </>
      )}
    </li>
  );
}

export default TodoItem;