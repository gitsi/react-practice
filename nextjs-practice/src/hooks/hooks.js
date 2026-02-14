import { useState, useEffect } from 'react'

export function useFetch(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let active = true

        setLoading(true)
        fetch(url)
            .then(res => res.json())
            .then(json => {
                if (active) {
                    setData(json)
                    setLoading(false)
                }
            })
            .catch(err => {
                if (active) {
                    setError(err)
                    setLoading(false)
                }
            })

        return () => { active = false }
    }, [url])

    return { data, loading, error }
}

export function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? JSON.parse(item) : initialValue
        } catch (error) {
            console.log(error)
            return initialValue
        }
    })

    const setValue = (value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value
            setStoredValue(valueToStore)
            window.localStorage.setItem(key, JSON.stringify(valueToStore))
        } catch (error) {
            console.log(error)
        }
    }

    return [storedValue, setValue]
}
