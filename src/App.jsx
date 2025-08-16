import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (inputValue.trim() === '') return
    
    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
      createdAt: new Date().toLocaleString()
    }
    
    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id, newText) => {
    if (newText.trim() === '') return
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodos = todos.filter(todo => !todo.completed)
  const completedTodos = todos.filter(todo => todo.completed)

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>✨ Todo App</h1>
          <p>Quản lý công việc của bạn một cách hiệu quả</p>
        </header>

        <form onSubmit={addTodo} className="todo-form">
          <div className="input-group">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Thêm công việc mới..."
              className="todo-input"
            />
            <button type="submit" className="add-btn">
              <span>+</span>
            </button>
          </div>
        </form>

        {todos.length > 0 && (
          <div className="filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Tất cả ({todos.length})
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Đang làm ({activeTodos.length})
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Hoàn thành ({completedTodos.length})
            </button>
            {completedTodos.length > 0 && (
              <button onClick={clearCompleted} className="clear-btn">
                Xóa hoàn thành
              </button>
            )}
          </div>
        )}

        <div className="todos-container">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              {todos.length === 0 ? (
                <>
                  <div className="empty-icon">📝</div>
                  <h3>Chưa có công việc nào</h3>
                  <p>Hãy thêm công việc đầu tiên của bạn!</p>
                </>
              ) : (
                <>
                  <div className="empty-icon">🔍</div>
                  <h3>Không tìm thấy công việc</h3>
                  <p>Thử thay đổi bộ lọc hoặc thêm công việc mới.</p>
                </>
              )}
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {todos.length > 0 && (
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Tổng cộng:</span>
              <span className="stat-value">{todos.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Đang làm:</span>
              <span className="stat-value">{activeTodos.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Hoàn thành:</span>
              <span className="stat-value">{completedTodos.length}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (isEditing) {
      onEdit(todo.id, editText)
      setIsEditing(false)
    } else {
      setIsEditing(true)
      setEditText(todo.text)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setIsEditing(false)
      setEditText(todo.text)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <button
          className={`checkbox ${todo.completed ? 'checked' : ''}`}
          onClick={() => onToggle(todo.id)}
        >
          {todo.completed && <span>✓</span>}
        </button>
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleEdit}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span className="todo-text">{todo.text}</span>
        )}
        
        <div className="todo-actions">
          <button
            onClick={handleEdit}
            className="action-btn edit-btn"
            title="Chỉnh sửa"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="action-btn delete-btn"
            title="Xóa"
          >
            🗑️
          </button>
        </div>
      </div>
      
      <div className="todo-meta">
        <small className="created-at">Tạo lúc: {todo.createdAt}</small>
      </div>
    </div>
  )
}

export default App
