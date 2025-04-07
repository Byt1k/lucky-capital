import { useEffect, useState } from 'react'

export const useDebounceValue = (initValue: string = '') => {
    const [value, setValue] = useState(initValue)
    const [debounceValue, setDebounceValue] = useState(initValue)

    useEffect(() => {
        const timeoutId = setTimeout(() => setDebounceValue(value), 300)

        return () => {
            clearTimeout(timeoutId)
        }
    }, [value])

    return {
        value,
        setValue,
        debounceValue,
    }
}
