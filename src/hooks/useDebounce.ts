import { useEffect, useState } from "react"

export function useDebounce<T>(value: T, delayMs: number): T {
    const [debounceValue, setDebounceValue] = useState<T>(value)
    useEffect(() => {
        const id = setTimeout(() => {
            setDebounceValue(value)

        }, delayMs);
        return () => clearTimeout(id)
    }, [value, delayMs])
    return debounceValue;
}