import { useState, useRef } from 'react'

function FormsDemo() {
    // --- Controlled Component State ---
    const [controlledValue, setControlledValue] = useState('')

    // --- Uncontrolled Component Ref ---
    const uncontrolledRef = useRef(null)

    // --- Multi-step Form State ---
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: ''
    })

    const handleMultiStepChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleControlledSubmit = (e) => {
        e.preventDefault()
        alert(`Controlled value: ${controlledValue}`)
    }

    const handleUncontrolledSubmit = (e) => {
        e.preventDefault()
        alert(`Uncontrolled value: ${uncontrolledRef.current.value}`)
    }

    return (
        <div className="component-card">
            <h2>Forms: Controlled vs Uncontrolled</h2>
            <p>Interview Focus: Syncing state vs reading from DOM via `useRef`.</p>

            <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                {/* Controlled Form */}
                <div style={{ padding: '1rem', border: '1px solid #444' }}>
                    <h3>Controlled</h3>
                    <p><small>Value is handled by React state.</small></p>
                    <form onSubmit={handleControlledSubmit}>
                        <input
                            type="text"
                            value={controlledValue}
                            onChange={(e) => setControlledValue(e.target.value)}
                            placeholder="Type here..."
                            style={{ background: '#333', color: 'white', padding: '8px', border: '1px solid #666', width: '80%' }}
                        />
                        <div style={{ marginTop: '0.5rem' }}>Current State: {controlledValue}</div>
                        <button type="submit" style={{ marginTop: '0.5rem' }}>Submit Controlled</button>
                    </form>
                </div>

                {/* Uncontrolled Form */}
                <div style={{ padding: '1rem', border: '1px solid #444' }}>
                    <h3>Uncontrolled</h3>
                    <p><small>Value is handled by the DOM, read via `ref` on submit.</small></p>
                    <form onSubmit={handleUncontrolledSubmit}>
                        <input
                            type="text"
                            ref={uncontrolledRef}
                            defaultValue="Initial Value"
                            style={{ background: '#333', color: 'white', padding: '8px', border: '1px solid #666', width: '80%' }}
                        />
                        <div style={{ marginTop: '0.5rem' }}>State: Not tracked in real-time.</div>
                        <button type="submit" style={{ marginTop: '0.5rem' }}>Submit Uncontrolled</button>
                    </form>
                </div>
            </section>

            <hr style={{ borderColor: '#444' }} />

            <section style={{ marginTop: '2rem' }}>
                <h3>Multi-step Form Example</h3>
                <p>Step {step} of 3</p>

                <div style={{ padding: '1.5rem', background: '#333', borderRadius: '8px' }}>
                    {step === 1 && (
                        <div>
                            <label>Name: </label>
                            <input name="name" value={formData.name} onChange={handleMultiStepChange} style={{ background: '#444', color: 'white', padding: '8px' }} />
                        </div>
                    )}
                    {step === 2 && (
                        <div>
                            <label>Email: </label>
                            <input name="email" value={formData.email} onChange={handleMultiStepChange} style={{ background: '#444', color: 'white', padding: '8px' }} />
                        </div>
                    )}
                    {step === 3 && (
                        <div>
                            <label>Age: </label>
                            <input name="age" value={formData.age} onChange={handleMultiStepChange} style={{ background: '#444', color: 'white', padding: '8px' }} />
                            <div style={{ marginTop: '1rem' }}>
                                <strong>Summary:</strong> {JSON.stringify(formData)}
                            </div>
                        </div>
                    )}

                    <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                        {step > 1 && <button onClick={() => setStep(step - 1)}>Previous</button>}
                        {step < 3 ? (
                            <button onClick={() => setStep(step + 1)}>Next</button>
                        ) : (
                            <button onClick={() => alert('Form Submitted!')} style={{ background: '#4caf50' }}>Finish</button>
                        )}
                    </div>
                </div>
            </section>
            <hr style={{ borderColor: '#444', margin: '2rem 0' }} />

            <section style={{ marginTop: '2rem' }}>
                <h3>Complex Multi-step Form (Different Inputs)</h3>
                <p>Demonstrating radio, checkbox, and select handling.</p>
                <AdvancedMultiStepForm />
            </section>
        </div>
    )
}

function AdvancedMultiStepForm() {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        plan: 'basic',
        newsletter: false,
        theme: 'dark'
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    return (
        <div style={{ padding: '1.5rem', background: '#2a2a2a', borderRadius: '8px', border: '1px solid #555' }}>
            <p>Step {step} of 3</p>

            {step === 1 && (
                <div>
                    <h4>Step 1: Select Plan</h4>
                    <label style={{ display: 'block', margin: '10px 0' }}>
                        <input type="radio" name="plan" value="basic" checked={formData.plan === 'basic'} onChange={handleChange} /> Basic Plan
                    </label>
                    <label style={{ display: 'block', margin: '10px 0' }}>
                        <input type="radio" name="plan" value="pro" checked={formData.plan === 'pro'} onChange={handleChange} /> Pro Plan
                    </label>
                </div>
            )}

            {step === 2 && (
                <div>
                    <h4>Step 2: Preferences</h4>
                    <label style={{ display: 'block', margin: '10px 0' }}>
                        <input type="checkbox" name="newsletter" checked={formData.newsletter} onChange={handleChange} /> Subscribe to Newsletter
                    </label>
                    <div style={{ marginTop: '10px' }}>
                        <label>Preferred Theme: </label>
                        <select name="theme" value={formData.theme} onChange={handleChange} style={{ background: '#444', color: 'white', padding: '5px' }}>
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="blue">Blue</option>
                        </select>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div>
                    <h4>Step 3: Review</h4>
                    <pre style={{ background: '#1a1a1a', padding: '10px', borderRadius: '4px' }}>
                        {JSON.stringify(formData, null, 2)}
                    </pre>
                </div>
            )}

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                {step > 1 && <button onClick={() => setStep(step - 1)}>Back</button>}
                {step < 3 ? (
                    <button onClick={() => setStep(step + 1)}>Continue</button>
                ) : (
                    <button onClick={() => alert('Advanced Form Submitted!')} style={{ background: '#2196F3' }}>Submit</button>
                )}
            </div>
        </div>
    )
}

export default FormsDemo
