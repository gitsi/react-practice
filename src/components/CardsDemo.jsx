const Card = ({ title, image, children, footer }) => {
    return (
        <div style={{
            background: '#2a2a2a',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid #444',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            transition: 'transform 0.2s',
            maxWidth: '350px'
        }}>
            {image && (
                <div style={{ height: '200px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={image} alt={title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover' }} />
                </div>
            )}
            <div style={{ padding: '1.5rem' }}>
                {title && <h3 style={{ margin: '0 0 1rem 0', color: '#646cff' }}>{title}</h3>}
                <div style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {children}
                </div>
            </div>
            {footer && (
                <div style={{
                    padding: '1rem 1.5rem',
                    borderTop: '1px solid #444',
                    background: '#222',
                    display: 'flex',
                    justifyContent: 'flex-end'
                }}>
                    {footer}
                </div>
            )}
        </div>
    )
}

function CardsDemo() {
    return (
        <div className="component-card">
            <h2>Composition (Cards)</h2>
            <p>Interview Focus: Component composition and the `children` prop.</p>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                <Card
                    title="React Architecture"
                    footer={<button style={{ padding: '4px 12px', fontSize: '0.8rem' }}>Learn More</button>}
                >
                    Understanding how components nest and share data is fundamental to professional React development.
                </Card>

                <Card
                    title="Performance Tips"
                    footer={<button style={{ background: '#646cff', color: 'white', padding: '4px 12px', fontSize: '0.8rem' }}>Read Now</button>}
                >
                    Use `useMemo` and `useCallback` to prevent unnecessary re-renders in large application trees.
                </Card>
            </div>
        </div>
    )
}

export default CardsDemo
