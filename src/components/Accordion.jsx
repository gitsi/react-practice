import { useState } from 'react'

const AccordionItem = ({ title, children, isOpen, onClick }) => {
    return (
        <div style={{ border: '1px solid #444', borderRadius: '4px', marginBottom: '0.5rem', overflow: 'hidden' }}>
            <button
                onClick={onClick}
                style={{
                    width: '100%',
                    padding: '1rem',
                    textAlign: 'left',
                    background: isOpen ? '#333' : '#222',
                    border: 'none',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer'
                }}
            >
                <span style={{ fontWeight: 'bold' }}>{title}</span>
                <span>{isOpen ? '▲' : '▼'}</span>
            </button>
            {isOpen && (
                <div style={{ padding: '1rem', background: '#2a2a2a', borderTop: '1px solid #444' }}>
                    {children}
                </div>
            )}
        </div>
    )
}

function Accordion() {
    const [openIndex, setOpenIndex] = useState(0)

    const items = [
        { title: 'What is React?', content: 'React is a JavaScript library for building user interfaces.' },
        { title: 'Why use Hooks?', content: 'Hooks allow you to use state and other React features without writing a class.' },
        { title: 'What are Portals?', content: 'Portals provide a way to render children into a DOM node that exists outside the hierarchy of the parent component.' }
    ]

    return (
        <div className="component-card">
            <h2>Accordion</h2>
            <p>Interview Focus: State management (`useState`), conditional rendering, and mapping over data.</p>

            <div style={{ marginTop: '1rem' }}>
                {items.map((item, index) => (
                    <AccordionItem
                        key={index}
                        title={item.title}
                        isOpen={openIndex === index}
                        onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    >
                        {item.content}
                    </AccordionItem>
                ))}
            </div>
        </div>
    )
}

export default Accordion
