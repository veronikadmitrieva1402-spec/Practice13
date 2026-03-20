import { useState, useEffect } from 'react';
import AddTodoForm from './components/AddTodoForm';
import TodoFilters from './components/TodoFilters';
import TodoItem from './components/TodoItem';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');

  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : false;
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
  }, [isDarkTheme]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;

  const themeStyles = {
    backgroundColor: isDarkTheme ? '#1a1a1a' : '#ffffff',
    color: isDarkTheme ? '#ffffff' : '#333333',
    minHeight: '100vh',
    transition: 'all 0.3s ease'
  };

  const containerStyles = {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  };

  const headerStyles = {
    textAlign: 'center',
    color: isDarkTheme ? '#ffffff' : '#333333',
    marginBottom: '20px'
  };

  const themeButtonStyles = {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '10px 15px',
    background: isDarkTheme ? '#ffffff' : '#333333',
    color: isDarkTheme ? '#333333' : '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={themeStyles}>
      <button onClick={() => setIsDarkTheme(!isDarkTheme)} style={themeButtonStyles}>
        {isDarkTheme ? 'Светлая тема' : 'Тёмная тема'}
      </button>

      <div style={containerStyles}>
        <h1 style={headerStyles}>Менеджер задач</h1>

        <AddTodoForm onAdd={addTodo} />

        <TodoFilters
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          isDarkTheme={isDarkTheme}
        />

        {filteredTodos.length === 0 ? (
          <p style={{ textAlign: 'center', color: isDarkTheme ? '#999' : '#999' }}>
            {filter === 'all' && 'Задач пока нет'}
            {filter === 'active' && 'Нет активных задач'}
            {filter === 'completed' && 'Нет выполненных задач'}
          </p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                task={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
                isDarkTheme={isDarkTheme}
              />
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <button
            onClick={() => setTodos([])}
            style={{
              marginTop: '20px',
              padding: '8px 16px',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            Очистить всё
          </button>
        )}
      </div>
    </div>
  );
}

export default App;