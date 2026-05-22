import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [task, setTask] = useState('')
  const activeCount = useMemo(
    () => todos.filter((todo) => !todo.done).length,
    [todos],
  )
  const completedCount = todos.length - activeCount

  const addTask = (event) => {
    event.preventDefault()
    const text = task.trim()
    if (!text) return
    setTodos((current) => [
      { id: `${Date.now()}-${Math.random()}`, text, done: false },
      ...current,
    ])
    setTask('')
  }

  const toggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  return (
    <div className="todo-app">
      <header className="todo-header">
        <div>
          <p className="todo-badge">{activeCount} open</p>
          <h1>Todo Tracker</h1>
        </div>
        <form className="todo-form" onSubmit={addTask}>
          <input
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Add a new task"
            aria-label="New task"
          />
          <button type="submit">Add</button>
        </form>
      </header>
      <section className="todo-summary">
        <p>{todos.length} tasks total</p>
        <p>{completedCount > 0 ? `${completedCount} completed` : 'No completed tasks yet'}</p>
      </section>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <button
              className="todo-toggle"
              type="button"
              onClick={() => toggleTodo(todo.id)}
              aria-label={`Mark ${todo.text} as ${todo.done ? 'active' : 'completed'}`}
            >
              {todo.done ? '✓' : ''}
            </button>
            <span>{todo.text}</span>
            <button
              className="todo-delete"
              type="button"
              onClick={() => deleteTodo(todo.id)}
              aria-label={`Delete ${todo.text}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
