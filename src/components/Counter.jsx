import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0)

    return (
        <div className="component-card">
            <h2>Counter</h2>
            <p>Interview Focus: Basic state updates and event handling.</p>

            <div style={{ fontSize: '3rem', margin: '2rem 0' }}>{count}</div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button onClick={() => setCount(count - 1)}>Decrement</button>
                <button onClick={() => setCount(0)}>Reset</button>
                <button onClick={() => setCount(count + 1)}>Increment</button>
            </div>
        </div>
    )
}

export default Counter
