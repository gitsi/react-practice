import { useState } from 'react'

function TodoList() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'Learn React Hooks', completed: false },
        { id: 2, text: 'Practice Interviews', completed: false }
    ])
    const [inputValue, setInputValue] = useState('')

    const addTodo = (e) => {
        e.preventDefault()
        if (!inputValue.trim()) return

        const newTodo = {
            id: Date.now(),
            text: inputValue,
            completed: false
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

    return (
        <div className="component-card">
            <h2>Todo List</h2>
            <p>Interview Focus: State management (`useState`), list rendering (`map`), and forms.</p>

            <form onSubmit={addTodo} style={{ marginBottom: '1rem' }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Add a new task..."
                    style={{ padding: '8px', width: '250px', marginRight: '8px', background: '#444', color: 'white', border: '1px solid #666' }}
                />
                <button type="submit">Add</button>
            </form>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {todos.map(todo => (
                    <li key={todo.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '8px',
                        borderBottom: '1px solid #444',
                        background: todo.completed ? '#1e3a1e' : 'transparent'
                    }}>
                        <span
                            onClick={() => toggleTodo(todo.id)}
                            style={{
                                cursor: 'pointer',
                                textDecoration: todo.completed ? 'line-through' : 'none',
                                flex: 1
                            }}
                        >
                            {todo.text}
                        </span>
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            style={{ backgroundColor: '#ff4d4f', padding: '4px 8px', fontSize: '12px' }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TodoList
