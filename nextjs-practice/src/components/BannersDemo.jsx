import { useState } from 'react'

const Banner = ({ type = 'info', message, onClose }) => {
    const styles = {
        info: { bg: '#1e3a5f', border: '#3b82f6', icon: 'ℹ️' },
        success: { bg: '#1e3a1e', border: '#22c55e', icon: '✅' },
        error: { bg: '#3a1e1e', border: '#ef4444', icon: '❌' },
        warning: { bg: '#3a3a1e', border: '#eab308', icon: '⚠️' }
    }

    const current = styles[type] || styles.info

    return (
        <div style={{
            padding: '1rem',
            borderRadius: '8px',
            background: current.bg,
            borderLeft: `5px solid ${current.border}`,
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.2rem' }}>{current.icon}</span>
                <span>{message}</span>
            </div>
            {onClose && (
                <button
                    onClick={onClose}
                    style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}
                >
                    &times;
                </button>
            )}
        </div>
    )
}

function BannersDemo() {
    const [banners, setBanners] = useState([
        { id: 1, type: 'success', message: 'Project successfully updated!' },
        { id: 2, type: 'info', message: 'There is a new system update available.' },
        { id: 3, type: 'error', message: 'Failed to sync data. Please try again.' }
    ])

    const removeBanner = (id) => {
        setBanners(banners.filter(b => b.id !== id))
    }

    return (
        <div className="component-card">
            <h2>Notification Banners</h2>
            <p>Interview Focus: Reusable component variants and prop-based styling.</p>

            <div style={{ marginTop: '1.5rem' }}>
                {banners.map(banner => (
                    <Banner
                        key={banner.id}
                        type={banner.type}
                        message={banner.message}
                        onClose={() => removeBanner(banner.id)}
                    />
                ))}

                {banners.length === 0 && (
                    <button onClick={() => window.location.reload()}>Restore Banners</button>
                )}
            </div>
        </div>
    )
}

export default BannersDemo
