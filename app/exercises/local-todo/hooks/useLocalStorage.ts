import {useEffect, useState} from "react";

export const useLocalStorage = <T>(key: string, initialValue: T) => {
    const [value, setValue] = useState<T>(initialValue)

    useEffect(() => {
        try {
            const item = localStorage.getItem(key)
            if (item) setValue(JSON.parse(item) as T)
        } catch (e) {
            console.warn(`Error reading localStorage of ${key}: ${e}`)
        }
    }, [key]);

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } catch (e) {
            console.warn(`Error setting localStorage of ${key}: ${e}`)
        }
    }, [key, value]);

    useEffect(() => {
        const handler = (e: StorageEvent) => {
            if (e.key === key) {
                setValue(e.newValue ? (JSON.parse(e.newValue) as T) : initialValue)
            }
        }

        window.addEventListener('storage', handler)
        return () => window.removeEventListener('storage', handler)
    }, [key, initialValue]);

    return [value, setValue] as const
}
