import { useState, useEffect } from 'react'

function DataFetcher() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [resource, setResource] = useState('posts')

    // Example of useEffect WITH dependency: Fetches data whenever 'resource' changes
    useEffect(() => {
        let active = true // To handle race conditions/cleanup

        const fetchData = async () => {
            setLoading(true)
            setError(null)
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/${resource}?_limit=5`)
                if (!response.ok) throw new Error('Network response was not ok')
                const result = await response.json()
                if (active) setData(result)
            } catch (err) {
                if (active) setError(err.message)
            } finally {
                if (active) setLoading(false)
            }
        }

        fetchData()

        return () => {
            active = false // Cancel updates if component unmounts or resource changes
        }
    }, [resource])

    return (
        <div className="component-card">
            <h2>API Data Fetcher</h2>
            <p>Interview Focus: `useEffect` dependency arrays, race conditions, loading/error states, and async logic.</p>

            <div style={{ marginBottom: '1rem' }}>
                <label>Select Resource: </label>
                <select
                    value={resource}
                    onChange={(e) => setResource(e.target.value)}
                    style={{ padding: '4px', background: '#333', color: 'white' }}
                >
                    <option value="posts">Posts</option>
                    <option value="users">Users</option>
                    <option value="todos">Todos</option>
                </select>
                <button onClick={() => setResource(resource)} style={{ marginLeft: '10px' }}>Refresh</button>
            </div>

            {loading && <div style={{ color: '#646cff' }}>Loading {resource}...</div>}
            {error && <div style={{ color: '#ff4d4f' }}>Error: {error}</div>}

            {!loading && !error && (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {data.map(item => (
                        <li key={item.id} style={{
                            padding: '10px',
                            border: '1px solid #444',
                            margin: '5px 0',
                            borderRadius: '4px',
                            fontSize: '0.9rem'
                        }}>
                            <strong>{item.title || item.name}</strong>
                            <p style={{ margin: '5px 0 0', color: '#aaa' }}>{item.body || item.email}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default DataFetcher
