import { useState } from 'react'

type ErrorType<T> = ({ [K in keyof T]?: string } & { common?: string }) | null

export const useError = <T>() => {
    const [errors, setErrors] = useState<ErrorType<T>>(null)

    const checkFieldError = (field: keyof T): boolean => {
        return !!errors?.[field]
    }

    const stringifyErrors = Object.values(errors || {}).join(', ')

    return {
        errors,
        setErrors,
        checkFieldError,
        stringifyErrors,
    }
}
