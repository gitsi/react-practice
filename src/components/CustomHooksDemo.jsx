import { useFetch, useLocalStorage } from '../hooks/hooks'

function CustomHooksDemo() {
    // Demo 1: useFetch
    const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/todos/1')

    // Demo 2: useLocalStorage
    const [name, setName] = useLocalStorage('username', 'Guest')

    return (
        <div className="component-card">
            <h2>Custom Hooks Demo</h2>
            <p>Interview Focus: Extracting logic for reusability and keeping components clean.</p>

            <section style={{ marginBottom: '2rem' }}>
                <h3>1. `useFetch` Hook</h3>
                <p><small>A hook that handles fetch logic and loading/error states.</small></p>
                <div style={{ background: '#333', padding: '1rem', borderRadius: '4px' }}>
                    {loading && <div>Fetching Todo #1...</div>}
                    {error && <div style={{ color: '#ff4d4f' }}>Error fetching</div>}
                    {data && (
                        <div>
                            <strong>Title:</strong> {data.title} <br />
                            <strong>Status:</strong> {data.completed ? '✅ Done' : '❌ Pending'}
                        </div>
                    )}
                </div>
            </section>

            <section>
                <h3>2. `useLocalStorage` Hook</h3>
                <p><small>A hook that syncs state with browser local storage.</small></p>
                <div style={{ background: '#333', padding: '1rem', borderRadius: '4px' }}>
                    <label>Update Persisted Name: </label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ background: '#444', color: 'white', padding: '8px', border: '1px solid #666' }}
                    />
                    <p>Refresh the page, and this name will persist!</p>
                    <button onClick={() => window.location.reload()} style={{ fontSize: '0.8rem', background: '#555' }}>
                        Simulate Refresh
                    </button>
                </div>
            </section>
        </div>
    )
}

export default CustomHooksDemo
