import { connect } from 'react-redux';
import { updateUser, resetUser } from '../store/actions';

function ReduxDemo({ user, updateUser, resetUser }) {
    const handleNameChange = (e) => {
        updateUser({ name: e.target.value });
    };

    const handleRoleChange = (e) => {
        updateUser({ role: e.target.value });
    };

    return (
        <div className="component-card">
            <h2>Classic React Redux Demo</h2>
            <p>Interview Focus: `Provider`, `connect`, `mapStateToProps`, `mapDispatchToProps`, and Middleware.</p>

            <div style={{ background: '#333', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <h3>Global User Profile State:</h3>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {user.role}</p>
            </div>

            <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ padding: '1rem', border: '1px solid #444' }}>
                    <h4>Update Profile (Global)</h4>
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

                <div style={{ padding: '1rem', border: '1px solid #444' }}>
                    <h4>The Redux Flow</h4>
                    <ul style={{ fontSize: '0.9rem', color: '#aaa', paddingLeft: '1.2rem' }}>
                        <li>1. UI triggers Action Creator</li>
                        <li>2. Action (Plain Object) is dispatched</li>
                        <li>3. **Middleware** logs the transition</li>
                        <li>4. Reducer calculates New State</li>
                        <li>5. UI re-renders via `connect()`</li>
                    </ul>
                </div>
            </section>
        </div>
    );
}

// Map the global Redux state to component props
const mapStateToProps = (state) => ({
    user: state.user
});

// Map dispatch actions to component props
const mapDispatchToProps = {
    updateUser,
    resetUser
};

// Use the connect() HOC to link the component to the store
export default connect(mapStateToProps, mapDispatchToProps)(ReduxDemo);
