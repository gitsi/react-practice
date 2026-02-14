import { useState } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import TodoList from './components/TodoList'
import Counter from './components/Counter'
import ModalManager from './components/ModalManager'
import DataFetcher from './components/DataFetcher'
import FormsDemo from './components/FormsDemo'
import ErrorBoundary from './components/ErrorBoundary'
import CustomHooksDemo from './components/CustomHooksDemo'
import Accordion from './components/Accordion'
import CardsDemo from './components/CardsDemo'
import BannersDemo from './components/BannersDemo'
import Carousel from './components/Carousel'
import DataTableDemo from './components/DataTableDemo'
import ReduxDemo from './components/ReduxDemo'
import './App.css'

function App() {
    return (
        <div className="app-container">
            <header>
                <h1>React Interview Practice</h1>
                <nav>
                    <NavLink to="/todo" className={({ isActive }) => isActive ? 'active' : ''}>Todo</NavLink>
                    <NavLink to="/counter" className={({ isActive }) => isActive ? 'active' : ''}>Counter</NavLink>
                    <NavLink to="/modal" className={({ isActive }) => isActive ? 'active' : ''}>Modals</NavLink>
                    <NavLink to="/api" className={({ isActive }) => isActive ? 'active' : ''}>API Fetch</NavLink>
                    <NavLink to="/forms" className={({ isActive }) => isActive ? 'active' : ''}>Forms</NavLink>
                    <NavLink to="/accordion" className={({ isActive }) => isActive ? 'active' : ''}>Accordion</NavLink>
                    <NavLink to="/cards" className={({ isActive }) => isActive ? 'active' : ''}>Cards</NavLink>
                    <NavLink to="/banners" className={({ isActive }) => isActive ? 'active' : ''}>Banners</NavLink>
                    <NavLink to="/carousel" className={({ isActive }) => isActive ? 'active' : ''}>Carousel</NavLink>
                    <NavLink to="/data-table" className={({ isActive }) => isActive ? 'active' : ''}>Data Table</NavLink>
                    <NavLink to="/redux" className={({ isActive }) => isActive ? 'active' : ''}>Redux Demo</NavLink>
                    <NavLink to="/error" className={({ isActive }) => isActive ? 'active' : ''}>Error Bounds</NavLink>
                    <NavLink to="/hooks" className={({ isActive }) => isActive ? 'active' : ''}>Custom Hooks</NavLink>
                </nav>
            </header>
            <main className="content">
                <Routes>
                    <Route path="/" element={<TodoList />} />
                    <Route path="/todo" element={<TodoList />} />
                    <Route path="/counter" element={<Counter />} />
                    <Route path="/modal" element={<ModalManager />} />
                    <Route path="/api" element={<DataFetcher />} />
                    <Route path="/forms" element={<FormsDemo />} />
                    <Route path="/accordion" element={<Accordion />} />
                    <Route path="/cards" element={<CardsDemo />} />
                    <Route path="/banners" element={<BannersDemo />} />
                    <Route path="/carousel" element={<Carousel />} />
                    <Route path="/data-table" element={<DataTableDemo />} />
                    <Route path="/redux" element={<ReduxDemo />} />
                    <Route path="/error" element={
                        <ErrorBoundary>
                            <div style={{ padding: '20px', border: '1px solid #ccc' }}>
                                <h3>Error Boundary Test</h3>
                                <p>This component is wrapped in an Error Boundary.</p>
                                <BuggyComponent />
                            </div>
                        </ErrorBoundary>
                    } />
                    <Route path="/hooks" element={<CustomHooksDemo />} />
                </Routes>
            </main>
        </div>
    )
}

// Helper to test Error Boundary
function BuggyComponent() {
    const [shouldCrash, setShouldCrash] = useState(false)
    if (shouldCrash) {
        throw new Error('I crashed!')
    }
    return (
        <button onClick={() => setShouldCrash(true)} style={{ backgroundColor: '#ff4d4f', color: 'white' }}>
            Trigger Crash
        </button>
    )
}

export default App
