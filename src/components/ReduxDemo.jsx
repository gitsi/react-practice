import { connect } from 'react-redux';
import { updateUser, resetUser, fetchPosts } from '../store/actions';

function ReduxDemo({ user, posts, loading, error, updateUser, resetUser, fetchPosts }) {
    const handleNameChange = (e) => {
        updateUser({ name: e.target.value });
    };

    const handleRoleChange = (e) => {
        updateUser({ role: e.target.value });
    };

    return (
        <div className="component-card">
            <h2>Classic React Redux Demo (with Custom Thunk)</h2>
            <p>Interview Focus: `Middleware`, `Custom Thunk`, `Async Actions`, and `connect` HOC.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <section>
                    <div style={{ background: '#333', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                        <h3>Global User Profile:</h3>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Role:</strong> {user.role}</p>
                    </div>

                    <div style={{ padding: '1rem', border: '1px solid #444' }}>
                        <h4>Update Profile (Sync)</h4>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Change Name: </label>
                            <input
                                type="text"
                                value={user.name}
                                onChange={handleNameChange}
                                style={{ background: '#444', color: 'white', padding: '5px', width: '100%', marginTop: '5px' }}
                            />
                        </div>
                        <div>
                            <label>Change Role: </label>
                            <select
                                value={user.role}
                                onChange={handleRoleChange}
                                style={{ background: '#444', color: 'white', padding: '5px', width: '100%', marginTop: '5px' }}
                            >
                                <option value="Viewer">Viewer</option>
                                <option value="Editor">Editor</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                        <button onClick={resetUser} style={{ marginTop: '1rem', background: '#ff4d4f' }}>
                            Reset to Default
                        </button>
                    </div>
                </section>

                <section>
                    <div style={{ padding: '1rem', background: '#222', borderRadius: '8px', minHeight: '300px' }}>
                        <h4>Async Action: Fetch Posts</h4>
                        <button
                            onClick={fetchPosts}
                            disabled={loading}
                            style={{ background: loading ? '#666' : '#28a745', marginBottom: '1rem' }}
                        >
                            {loading ? 'Fetching...' : 'Fetch Posts'}
                        </button>

                        {error && <p style={{ color: '#ff4d4f' }}>Error: {error}</p>}

                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {posts.map(post => (
                                <li key={post.id} style={{ marginBottom: '1rem', padding: '0.5rem', borderBottom: '1px solid #444' }}>
                                    <h5 style={{ margin: '0 0 5px 0', color: '#646cff' }}>{post.title}</h5>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#aaa' }}>{post.body.substring(0, 50)}...</p>
                                </li>
                            ))}
                        </ul>
                        {!loading && posts.length === 0 && <p style={{ color: '#888' }}>No posts fetched yet.</p>}
                    </div>
                </section>
            </div>
        </div>
    );
}

// Map the global Redux state to component props
const mapStateToProps = (state) => ({
    user: state.user,
    posts: state.posts,
    loading: state.loading,
    error: state.error
});

// Map dispatch actions to component props
const mapDispatchToProps = {
    updateUser,
    resetUser,
    fetchPosts
};

export default connect(mapStateToProps, mapDispatchToProps)(ReduxDemo);
