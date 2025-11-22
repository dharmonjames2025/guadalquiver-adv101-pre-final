import React, { useState, useMemo } from 'react';
import styles from '../styles/todos.module.css';

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Add a new todo
  const addTodo = () => {
    if (inputValue.trim() === '') {
      alert('Please enter a task');
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  // Update an existing todo
  const updateTodo = (id, newText) => {
    if (newText.trim() === '') {
      alert('Task cannot be empty');
      return;
    }
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle todo completion status
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Filter todos based on tab and search query
  const filteredTodos = useMemo(() => {
    let filtered = todos;

    // Filter by tab
    if (activeTab === 'active') {
      filtered = filtered.filter((todo) => !todo.completed);
    } else if (activeTab === 'completed') {
      filtered = filtered.filter((todo) => todo.completed);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter((todo) =>
        todo.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [todos, activeTab, searchQuery]);

  const activeTodosCount = todos.filter((todo) => !todo.completed).length;
  const completedTodosCount = todos.filter((todo) => todo.completed).length;

  // Handle Enter key in input
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  // Handle Enter key in edit mode
  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      updateTodo(id, editingText);
    } else if (e.key === 'Escape') {
      setEditingId(null);
      setEditingText('');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>📝 My To-Do List</h1>

        {/* Input Section */}
        <div className={styles.inputSection}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className={styles.input}
          />
          <button onClick={addTodo} className={styles.addButton}>
            Add Task
          </button>
        </div>

        {/* Search Section */}
        <div className={styles.searchSection}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks..."
            className={styles.searchInput}
          />
        </div>

        {/* Tab Navigation */}
        <div className={styles.tabs}>
          <button
            onClick={() => setActiveTab('all')}
            className={`${styles.tab} ${activeTab === 'all' ? styles.activeTab : ''}`}
          >
            All ({todos.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`${styles.tab} ${activeTab === 'active' ? styles.activeTab : ''}`}
          >
            To Do ({activeTodosCount})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`${styles.tab} ${activeTab === 'completed' ? styles.activeTab : ''}`}
          >
            Completed ({completedTodosCount})
          </button>
        </div>

        {/* Todo List */}
        <div className={styles.todoList}>
          {filteredTodos.length === 0 ? (
            <p className={styles.emptyMessage}>
              {todos.length === 0
                ? 'No tasks yet. Add one to get started!'
                : searchQuery
                  ? 'No tasks match your search.'
                  : 'No tasks in this category.'}
            </p>
          ) : (
            filteredTodos.map((todo) => (
              <div key={todo.id} className={styles.todoItem}>
                <div className={styles.todoContent}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className={styles.checkbox}
                  />
                  {editingId === todo.id ? (
                    <input
                      type="text"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyDown={(e) => handleEditKeyPress(e, todo.id)}
                      autoFocus
                      className={styles.editInput}
                    />
                  ) : (
                    <div className={styles.todoText}>
                      <span
                        className={`${styles.text} ${
                          todo.completed ? styles.completedText : ''
                        }`}
                      >
                        {todo.text}
                      </span>
                      <span className={styles.timestamp}>{todo.createdAt}</span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className={styles.actions}>
                  {editingId === todo.id ? (
                    <>
                      <button
                        onClick={() => updateTodo(todo.id, editingText)}
                        className={`${styles.button} ${styles.saveButton}`}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null);
                          setEditingText('');
                        }}
                        className={`${styles.button} ${styles.cancelButton}`}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(todo.id);
                          setEditingText(todo.text);
                        }}
                        className={`${styles.button} ${styles.editButton}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className={`${styles.button} ${styles.deleteButton}`}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Statistics */}
        {todos.length > 0 && (
          <div className={styles.stats}>
            <p>Total Tasks: <strong>{todos.length}</strong></p>
            <p>Completed: <strong>{completedTodosCount}</strong></p>
            <p>Pending: <strong>{activeTodosCount}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}
