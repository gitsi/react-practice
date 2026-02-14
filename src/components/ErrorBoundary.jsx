import { Component } from 'react'

/**
 * Functional components cannot natively be Error Boundaries (they lack a lifecycle method 
 * equivalent to getDerivedStateFromError or componentDidCatch). 
 * This is the common practice: use a class component as the boundary.
 */
class ErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false, error: null }
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true, error }
    }

    componentDidCatch(error, errorInfo) {
        // You can also log the error to an error reporting service
        console.error("ErrorBoundary caught an error", error, errorInfo)
    }

    render() {
        if (this.state.hasError) {
            // Custom fallback UI
            return (
                <div style={{ padding: '2rem', border: '2px solid #ff4d4f', background: '#321d1d', color: '#ff4d4f', borderRadius: '8px' }}>
                    <h2>Oops! Something went wrong.</h2>
                    <p>This UI is rendered by the Error Boundary.</p>
                    <pre style={{ background: '#000', padding: '1rem', color: '#ff7875', overflow: 'auto' }}>
                        {this.state.error && this.state.error.toString()}
                    </pre>
                    <button
                        onClick={() => this.setState({ hasError: false })}
                        style={{ backgroundColor: '#ff4d4f', color: 'white', marginTop: '1rem' }}
                    >
                        Try to Recover
                    </button>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
