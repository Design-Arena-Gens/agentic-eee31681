'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)
  const [color, setColor] = useState('#667eea')
  const [todos, setTodos] = useState<string[]>([])
  const [todoInput, setTodoInput] = useState('')
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const generateRandomColor = () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')
    setColor(randomColor)
  }

  const addTodo = () => {
    if (todoInput.trim()) {
      setTodos([...todos, todoInput])
      setTodoInput('')
    }
  }

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index))
  }

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="container">
      <div className="hero">
        <h1>Interactive Web Experience</h1>
        <p>Explore multiple interactive features in one place</p>
      </div>

      <div className="features">
        <div className="feature-card">
          <h2>🎨 Color Generator</h2>
          <p>Generate random colors and see them come to life</p>
          <div className="color-display" style={{ backgroundColor: color }}>
            {color.toUpperCase()}
          </div>
          <button onClick={generateRandomColor}>Generate Color</button>
        </div>

        <div className="feature-card">
          <h2>🔢 Counter</h2>
          <p>A simple yet satisfying counter</p>
          <div className="counter">{count}</div>
          <div className="button-group">
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
          </div>
        </div>

        <div className="feature-card">
          <h2>⏱️ Stopwatch</h2>
          <p>Track your time with precision</p>
          <div className="timer">
            <div className="timer-display">{formatTime(time)}</div>
          </div>
          <div className="button-group">
            <button onClick={() => setIsRunning(!isRunning)}>
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button onClick={() => { setTime(0); setIsRunning(false); }}>
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="interactive-section">
        <h2 style={{ color: '#667eea', marginBottom: '1.5rem' }}>✅ Todo List</h2>
        <p style={{ color: '#555', marginBottom: '1rem' }}>Keep track of your tasks</p>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={todoInput}
          onChange={(e) => setTodoInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add Task</button>
        <ul className="todo-list">
          {todos.map((todo, index) => (
            <li key={index} className="todo-item">
              <span>{todo}</span>
              <button className="delete-btn" onClick={() => deleteTodo(index)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
        {todos.length === 0 && (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '2rem' }}>
            No tasks yet. Add one to get started!
          </p>
        )}
      </div>
    </div>
  )
}
