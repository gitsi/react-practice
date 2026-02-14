import { useState, useEffect } from 'react'

const Carousel = () => {
    const [slides, setSlides] = useState([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchCarouselData = async () => {
            setLoading(true)
            try {
                // Fetch text/data from JSONPlaceholder (API 1)
                const postsRes = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
                const posts = await postsRes.json()

                // Combine with images from Picsum (API 2)
                const combinedData = posts.map((post, index) => ({
                    id: post.id,
                    title: post.title,
                    description: post.body.substring(0, 100) + '...',
                    image: `https://picsum.photos/id/${index + 10}/800/400`
                }))

                setSlides(combinedData)
            } catch (err) {
                setError('Failed to load carousel data')
            } finally {
                setLoading(false)
            }
        }

        fetchCarouselData()
    }, [])

    // Auto-advance logic
    useEffect(() => {
        if (slides.length === 0 || loading) return

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length)
        }, 5000)

        return () => clearInterval(timer)
    }, [slides, loading])

    const nextSlide = () => setCurrentIndex((currentIndex + 1) % slides.length)
    const prevSlide = () => setCurrentIndex((currentIndex - 1 + slides.length) % slides.length)

    if (loading) return <div className="component-card">Loading amazing slides...</div>
    if (error) return <div className="component-card" style={{ color: 'red' }}>{error}</div>

    return (
        <div className="component-card">
            <h2>Dynamic Carousel</h2>
            <p>Interview Focus: Multi-API orchestration, `useEffect` cleanups (intervals), and complex UI state.</p>

            <div style={{
                position: 'relative',
                width: '100%',
                height: '400px',
                marginTop: '1.5rem',
                borderRadius: '12px',
                overflow: 'hidden',
                background: '#1a1a1a'
            }}>
                {/* Slides */}
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: index === currentIndex ? 1 : 0,
                            transition: 'opacity 0.8s ease-in-out',
                            zIndex: index === currentIndex ? 1 : 0
                        }}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            padding: '2rem',
                            background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
                            color: 'white',
                            textAlign: 'left'
                        }}>
                            <h3 style={{ margin: '0 0 0.5rem 0', textTransform: 'capitalize' }}>{slide.title}</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: '#ccc' }}>{slide.description}</p>
                        </div>
                    </div>
                ))}

                {/* Controls */}
                <button
                    onClick={prevSlide}
                    style={{
                        position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)',
                        zIndex: 10, background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white',
                        padding: '10px', borderRadius: '50%', cursor: 'pointer'
                    }}
                >
                    &#10094;
                </button>
                <button
                    onClick={nextSlide}
                    style={{
                        position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)',
                        zIndex: 10, background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white',
                        padding: '10px', borderRadius: '50%', cursor: 'pointer'
                    }}
                >
                    &#10095;
                </button>

                {/* Dots */}
                <div style={{
                    position: 'absolute', bottom: '10px', width: '100%', display: 'flex',
                    justifyContent: 'center', gap: '8px', zIndex: 10
                }}>
                    {slides.map((_, index) => (
                        <div
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            style={{
                                width: '10px', height: '10px', borderRadius: '50%',
                                background: index === currentIndex ? '#646cff' : '#666',
                                cursor: 'pointer', transition: 'background 0.3s'
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Carousel
