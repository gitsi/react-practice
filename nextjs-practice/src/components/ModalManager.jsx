import { useState } from 'react'
import Modal from './Modal'

function ModalManager() {
    const [isSimpleModalOpen, setIsSimpleModalOpen] = useState(false)
    const [isFormModalOpen, setIsFormModalOpen] = useState(false)

    return (
        <div className="component-card">
            <h2>Modal Dialogs</h2>
            <p>Interview Focus: Portals (`createPortal`), custom logic in `useEffect` (event listeners, body scroll lock), and `useRef`.</p>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setIsSimpleModalOpen(true)}>Open Simple Modal</button>
                <button onClick={() => setIsFormModalOpen(true)}>Open Confirmation Modal</button>
            </div>

            {/* Simple Text Modal */}
            <Modal
                isOpen={isSimpleModalOpen}
                onClose={() => setIsSimpleModalOpen(false)}
                title="Welcome Modal"
            >
                <p>This modal is rendered using a React Portal. It is physically located at the end of the `body` tag, but logically behaves as a child of this component.</p>
                <button onClick={() => setIsSimpleModalOpen(false)}>Close</button>
            </Modal>

            {/* Confirmation Modal */}
            <Modal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                title="Confirm Action"
            >
                <p>Are you sure you want to proceed with this highly critical simulated action?</p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                    <button onClick={() => setIsFormModalOpen(false)} style={{ background: '#444' }}>Cancel</button>
                    <button onClick={() => {
                        alert('Action confirmed!')
                        setIsFormModalOpen(false)
                    }} style={{ background: '#646cff', color: 'white' }}>Confirm</button>
                </div>
            </Modal>
        </div>
    )
}

export default ModalManager
